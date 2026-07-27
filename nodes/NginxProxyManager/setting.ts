import { IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const settingsOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'settings' ],
            },
        },
        options: [{
            name: 'Get',
            value: 'get',
            action: 'Get one proxy hosts',
            description: 'Get one proxy hosts'
        }, {
            name: 'Update',
            value: 'put',
            action: 'Update the settings',
            description: 'Update the settings'
        }],
        default: 'get'
    },

    {
        displayName: 'Action',
        name: 'value',
        type: 'options',
        displayOptions: {
            show: {
                resource: [ 'settings' ],
                operation: [ 'put' ]
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-options-type-unsorted-items
        options: [
            {
                name: 'Congratulation Page',
                value: 'congratulations',
            }, 
            {
                name: '404 Page',
                value: '404',
            },  
            {
                name: 'No Response (444)',
                value: '444',
            },  
            {
                name: 'Redirect',
                value: 'redirect',
            },  
            {
                name: 'Custom Page',
                value: 'html',
            }
        ],
        default: 'congratulations'
    },

    {
		displayName: 'Redirect To',
		name: 'redirect',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: [ 'settings' ],
				operation: [ 'put' ],
                value: [ 'redirect' ]
			},
		},
		default: '',
	},

    {
		displayName: 'Custom Page',
		name: 'html',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: [ 'settings' ],
				operation: [ 'put' ],
                value: [ 'html' ]
			},
		},
        typeOptions: {
            rows: 5,
            editor: 'htmlEditor'
        },
		default: '',
	},
]

export class SettingsExecute {
    static async execute(node: IExecuteFunctions, credentials: any, token: string) {
        switch(node.getNodeParameter('operation', 0).toString()) {
            case 'get': return this.get(node, credentials, token)
            case 'put': return this.put(node, credentials, token)
        }

        throw new Error('General error')
    }

    private static async get(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/settings',
            headers: { Authorization: "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])    
    } 

    private static async put(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'PUT',
            url: credentials.url + '/api/settings/default-site',
            headers: { Authorization: "Bearer " + token },
            json: true,
            body: {
                value: node.getNodeParameter('value', 0),
                meta: {
                    redirect: node.getNodeParameter('redirect', 0, ''),
                    html: node.getNodeParameter('html', 0, '')
                }
            },
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])    
    }
}