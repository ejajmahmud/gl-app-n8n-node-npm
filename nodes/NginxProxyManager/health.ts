import { IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const healthOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'health' ],
            },
        },
        options: [{
            name: 'Get',
            value: 'get',
            action: 'Get the system health',
            description: 'Get the system health'
        }],
        default: 'get'
    }
]

export class HealthExecute {
    static async execute(node: IExecuteFunctions, credentials: any, token: string) {
        switch(node.getNodeParameter('operation', 0).toString()) {
            case 'get': return this.get(node, credentials, token)
        }

        throw new Error('General error')
    }

    private static async get(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/',
            headers: { Authorization: "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])    
    }
}