import { IDataObject, IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const accessListsOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'access_lists' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-options-type-unsorted-items
        options: [{
            name: 'Get Many',
            value: 'get_many',
            action: 'Get all the access lists',
            description: 'Get all the access lists'
        }, {
            name: 'Get',
            value: 'get',
            action: 'Get one access lists',
            description: 'Get one access lists'
        }, {
            name: 'Create',
            value: 'post',
            action: 'Create a new access list',
            description: 'Create a new access list'
        }, {
            name: 'Update',
            value: 'put',
            action: 'Update an access list',
            description: 'Update an access list'
        }, {
            name: 'Delete',
            value: 'delete',
            action: 'Delete an access list',
            description: 'Delete an access list'
        }],
        default: 'get_many',
    },

    {
		displayName: 'ID',
		name: 'id',
		type: 'number',
		required: true,
		displayOptions: {
			show: {
				resource: [ 'access_lists' ],
				operation: [ 'get', 'put', 'delete' ],
			},
		},
		default: '',
	},

    {
        displayName: 'Name',
        name: 'name',
        default: '',
        required: true,
        type: 'string',
        displayOptions: {
            show: {
                resource: [ 'access_lists' ],
                operation: [ 'post' ],
            },
        },
    },

    {
        displayName: 'Options',
        name: 'options',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                resource: [ 'access_lists' ],
                operation: [ 'post' ],
            },
        },
        options: [
            {
                displayName: 'Satisfy Any',
                name: 'satisfy_any',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Pass Auth',
                name: 'pass_auth',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Authorization',
                name: 'items',
                type: 'fixedCollection',
                default: {},
                required: true,
                typeOptions: {
                    multipleValues: true
                },
                options: [
                    {
                        displayName: '',
                        name: 'itemGroup',
                        values: [
                            {
                                displayName: 'Username',
                                name: 'username',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Password',
                                name: 'password',
                                type: 'string',
                                typeOptions: {
                                    password: true
                                },
                                required: true,
                                default: '',
                            },
                        ],
                    }
                ],
            },
            {
                displayName: 'Access',
                name: 'clients',
                type: 'fixedCollection',
                default: {},
                required: true,
                typeOptions: {
                    multipleValues: true
                },
                options: [
                    {
                        displayName: '',
                        name: 'clientGroup',
                        values: [
                            {
                                displayName: 'IP / Subnet',
                                name: 'address',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Directive',
                                name: 'directive',
                                type: 'hidden',
                                default: 'allow',
                            },
                        ],
                    }
                ],
            },
        ]
    },

    {
        displayName: 'Options',
        name: 'options',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                resource: [ 'access_lists' ],
                operation: [ 'put' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-collection-type-unsorted-items
        options: [
            {
                displayName: 'Name',
                name: 'name',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Satisfy Any',
                name: 'satisfy_any',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Pass Auth',
                name: 'pass_auth',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Authorization',
                name: 'items',
                type: 'fixedCollection',
                default: {},
                required: true,
                typeOptions: {
                    multipleValues: true
                },
                options: [
                    {
                        displayName: '',
                        name: 'itemGroup',
                        values: [
                            {
                                displayName: 'Username',
                                name: 'username',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Password',
                                name: 'password',
                                type: 'string',
                                typeOptions: {
                                    password: true
                                },
                                required: true,
                                default: '',
                            },
                        ],
                    }
                ],
            },
            {
                displayName: 'Access',
                name: 'clients',
                type: 'fixedCollection',
                default: {},
                required: true,
                typeOptions: {
                    multipleValues: true
                },
                options: [
                    {
                        displayName: '',
                        name: 'clientGroup',
                        values: [
                            {
                                displayName: 'IP / Subnet',
                                name: 'address',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Directive',
                                name: 'directive',
                                type: 'hidden',
                                default: 'allow',
                            },
                        ],
                    }
                ],
            },
        ]
    },

    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        default: {},
        placeholder: 'Add Field',
        displayOptions: {
            show: {
                resource: [ 'access_lists'],
                operation: [ 'get_many', 'get' ],
            },
        },
        options: [{
            displayName: 'Expand Owner',
            name: 'owner',
            type: 'boolean',
            default: false
        }, {
            displayName: 'Expand Clients',
            name: 'clients',
            type: 'boolean',
            default: false,
        }, {
            displayName: 'Expand Items',
            name: 'items',
            type: 'boolean',
            default: false,
        }, {
            displayName: 'Filter',
            description: 'Filter the result by the name',
            name: 'query',
            type: 'string',
            default: '',
        }]									
    },
]

export class AccessListsExecute {
    static async execute(node: IExecuteFunctions, credentials: any, token: string) {
        switch(node.getNodeParameter('operation', 0).toString()) {
            case 'get_many': return this.get_many(node, credentials, token)
            case 'get': return this.get(node, credentials, token)
            case 'post': return this.post(node, credentials, token)
            case 'put': return this.put(node, credentials, token)
            case 'delete': return this.delete(node, credentials, token)
        }

        throw new Error('General error')
    }

    private static async get_many(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/nginx/access-lists',
            headers: { Authorization: "Bearer " + token },
            qs: {
                expand: this.parseOptional(node.getNodeParameter('additionalFields', 0)),
                query: node.getNodeParameter('additionalFields', 0).query
            },
            json: true,
            ignoreHttpStatusErrors: true
        })

        return Promise.resolve([node.helpers.returnJsonArray(response)])
    } 

    private static async get(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/nginx/access-lists/' + id,
            headers: { Authorization: "Bearer " + token },
            qs: {
                expand: this.parseOptional(node.getNodeParameter('additionalFields', 0)),
                query: node.getNodeParameter('additionalFields', 0).query
            },
            json: true,
            ignoreHttpStatusErrors: true
        })
        
        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])
    } 

    private static async post(node: IExecuteFunctions, credentials: any, token: string) {        
        var options = node.getNodeParameter('options', 0) as IDataObject

        var response = await node.helpers.httpRequest({
            method: 'POST',
            url: credentials.url + '/api/nginx/access-lists',
            headers: { "Authorization": "Bearer " + token },
            json: true,
            body: {
                name: node.getNodeParameter('name', 0),
                items: options.items ? (options.items as any)!.itemGroup : [],
                satisfy_any: options.satisfy_any || false,
                pass_auth: options.pass_auth || false,
                clients: options.clients ? (options.clients as any)!.clientGroup : [],
            },
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])
    } 

    private static async put(node: IExecuteFunctions, credentials: any, token: string) {
        var options = node.getNodeParameter('options', 0) as IDataObject
        var id = node.getNodeParameter('id', 0)

        var body: any = {}

        Object.entries(options).forEach((option) => {
            if(option[0] == 'items') {
                body['items'] = (option[1] as any).itemGroup
            } else if(option[0] == 'clients') {
                body['clients'] = (option[1] as any).clientGroup
            } else body[option[0]] = option[1]
        })

        node.logger.info(JSON.stringify(body))

        var response = await node.helpers.httpRequest({
            method: 'PUT',
            url: credentials.url + '/api/nginx/access-lists/' + id,
            headers: { "Authorization": "Bearer " + token },
            json: true,
            body: body,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])
    } 

    private static async delete(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'DELETE',
            url: credentials.url + '/api/nginx/access-lists/' + id,
            headers: { "Authorization": "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])
    }

    private static parseOptional(optionals: IDataObject) {
        var value: string = ""

        Object.entries(optionals).forEach((parameter) => {
            if(parameter[1] == true && parameter[0] != 'query') value += parameter[0] + ','
        })

        return value;
    } 
}