import { IDataObject, IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const logsOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'logs' ],
            },
        },
        options: [{
            name: 'Get',
            value: 'get_many',
            action: 'Get all the logs',
            description: 'Get all the logs'
        }],
        default: 'get_many'
    },

    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        default: {},
        placeholder: 'Add Field',
        displayOptions: {
            show: {
                resource: [ 'logs'],
                operation: [ 'get_many' ],
            },
        },
        options: [{
            displayName: 'Expand User',
            name: 'user',
            type: 'boolean',
            default: false
        }, {
            displayName: 'Filter',
            description: 'Filter the result by the name',
            name: 'query',
            type: 'string',
            default: '',
        }]									
    },
]

export class LogsExecute {
    static async execute(node: IExecuteFunctions, credentials: any, token: string) {
        switch(node.getNodeParameter('operation', 0).toString()) {
            case 'get_many': return this.get(node, credentials, token)
        }

        throw new Error('General error')
    }

    private static async get(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/audit-log',
            headers: { Authorization: "Bearer " + token },
            json: true,
            qs: {
                expand: this.parseOptional(node.getNodeParameter('additionalFields', 0)),
                query: node.getNodeParameter('additionalFields', 0).query
            },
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