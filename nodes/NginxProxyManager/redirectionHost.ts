import { IDataObject, IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const redirectionHostsOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'redirection_hosts' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-options-type-unsorted-items
        options: [{
            name: 'Get Many',
            value: 'get_many',
            action: 'Get all the redirection hosts',
            description: 'Get all the redirection hosts'
        }, {
            name: 'Get',
            value: 'get',
            action: 'Get one redirection hosts',
            description: 'Get one redirection hosts'
        }, {
            name: 'Create',
            value: 'post',
            action: 'Create a new redirection host',
            description: 'Create a new redirection host'
        }, {
            name: 'Update',
            value: 'put',
            action: 'Update an redirection host',
            description: 'Update an redirection host'
        }, {
            name: 'Status',
            value: 'status',
            action: 'Change the redirection host status',
            description: 'Change the redirection host status'
        },{
            name: 'Delete',
            value: 'delete',
            action: 'Delete an redirection host',
            description: 'Delete an redirection host'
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
				resource: [ 'redirection_hosts' ],
				operation: [ 'get', 'put', 'delete', 'status' ],
			},
		},
		default: '',
	},

    {
        displayName: 'Enabled',
        name: 'status',
        type: 'boolean',
        default: true,
        displayOptions: {
            show: {
                resource: [ 'redirection_hosts'],
                operation: [ 'status' ],
            },
        }
    },

    {
        displayName: 'Domain Names',
        name: 'domains',
        type: 'fixedCollection',
        default: {},
        required: true,
        displayOptions: {
            show: {
                resource: [ 'redirection_hosts' ],
                operation: [ 'post', 'put' ],
            },
        },
        typeOptions: {
            multipleValues: true
        },
        options: [
            {
                displayName: 'Domains',
                name: 'domainGroup',
                values: [
                    {
                        displayName: 'Domain',
                        name: 'domain',
                        type: 'string',
                        required: true,
                        default: '',
                    },
                ],
            },
        ],
    },
    {
        displayName: 'Forward Scheme',
        name: 'forward_scheme',
        type: 'options',
        required: true,
        default: 'auto',
        displayOptions: {
			show: {
				resource: [ 'redirection_hosts' ],
				operation: [ 'post' ],
			},
		},
        options: [
            {
                name: 'HTTP',
                value: 'http',
            },
            {
                name: 'HTTPS',
                value: 'https',
            },
            {
                name: 'Auto',
                value: 'auto'
            }
        ]
    },
    {
        displayName: 'Forward Domain Name',
        name: 'forward_domain_name',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {
			show: {
				resource: [ 'redirection_hosts' ],
				operation: [ 'post' ],
			},
		},
    },
    {
        displayName: 'Forward HTTP Code',
        name: 'forward_http_code',
        type: 'options',
        required: true,
        default: '300',
        displayOptions: {
			show: {
				resource: [ 'redirection_hosts' ],
				operation: [ 'post' ],
			},
		},
        options: [
            {
                name: '300 Multiple Choices',
                value: '300',
            },
            {
                name: '301 Moved Permanently',
                value: '301',
            },
            {
                name: '302 Found Permanently',
                value: '302',
            },
            {
                name: '303 See Other',
                value: '303',
            },
            {
                name: '307 Temporary Redirect',
                value: '307',
            },
            {
                name: '308 Permanent Redirect',
                value: '308',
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
                resource: [ 'redirection_hosts' ],
                operation: [ 'post' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-collection-type-unsorted-items
        options: [
            {
                displayName: 'Preserve Path',
                name: 'preserve_path',
                type: 'boolean',
                default: true,
            },
            {
                displayName: 'SSL Forced',
                name: 'ssl_forced',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'HTTP2 Support',
                name: 'http2_support',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'HSTS Enable',
                name: 'hsts_enabled',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'HSTS Subdomains',
                name: 'hsts_subdomains',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Certificate ID',
                name: 'certificate_id',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'Block Exploits',
                name: 'block_exploits',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Advanced Config',
                name: 'advanced_config',
                type: 'string',
                typeOptions: {
                    rows: 5
                },
                default: '',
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
                resource: [ 'redirection_hosts' ],
                operation: [ 'put' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-collection-type-unsorted-items
        options: [
            {
                displayName: 'Forward Scheme',
                name: 'forward_scheme',
                type: 'options',
                default: 'auto',
                options: [
                    {
                        name: 'HTTP',
                        value: 'http',
                    },
                    {
                        name: 'HTTPS',
                        value: 'https',
                    },
                    {
                        name: 'Auto',
                        value: 'auto'
                    }
                ]
            },
            {
                displayName: 'Forward Domain Name',
                name: 'forward_domain_name',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Forward HTTP Code',
                name: 'forward_http_code',
                type: 'options',
                default: '300',
                options: [
                    {
                        name: '300 Multiple Choices',
                        value: '300',
                    },
                    {
                        name: '301 Moved Permanently',
                        value: '301',
                    },
                    {
                        name: '302 Found Permanently',
                        value: '302',
                    },
                    {
                        name: '303 See Other',
                        value: '303',
                    },
                    {
                        name: '307 Temporary Redirect',
                        value: '307',
                    },
                    {
                        name: '308 Permanent Redirect',
                        value: '308',
                    },
                ]
            },
            {
                displayName: 'Preserve Path',
                name: 'preserve_path',
                type: 'boolean',
                default: true,
            },
            {
                displayName: 'SSL Forced',
                name: 'ssl_forced',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'HTTP2 Support',
                name: 'http2_support',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'HSTS Enable',
                name: 'hsts_enabled',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'HSTS Subdomains',
                name: 'hsts_subdomains',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Certificate ID',
                name: 'certificate_id',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'Block Exploits',
                name: 'block_exploits',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Advanced Config',
                name: 'advanced_config',
                type: 'string',
                typeOptions: {
                    rows: 5
                },
                default: '',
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
                resource: [ 'redirection_hosts'],
                operation: [ 'get_many', 'get' ],
            },
        },
        options: [{
            displayName: 'Expand Owner',
            name: 'owner',
            type: 'boolean',
            default: false
        }, {
            displayName: 'Expand Certificate',
            name: 'certificate',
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

export class RedirectionHostsExecute {
    static async execute(node: IExecuteFunctions, credentials: any, token: string) {
        switch(node.getNodeParameter('operation', 0).toString()) {
            case 'get_many': return this.get_many(node, credentials, token)
            case 'get': return this.get(node, credentials, token)
            case 'post': return this.post(node, credentials, token)
            case 'put': return this.put(node, credentials, token)
            case 'status': return this.status(node, credentials, token)
            case 'delete': return this.delete(node, credentials, token)
        }

        throw new Error('General error')
    }

    private static async get_many(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/nginx/redirection-hosts',
            headers: { Authorization: "Bearer " + token },
            qs: {
                expand: this.parseOptional(node.getNodeParameter('additionalFields', 0)),
                query: node.getNodeParameter('additionalFields', 0).query
            },
            json: true,
        })

        return Promise.resolve([node.helpers.returnJsonArray(response)])
    }

    private static async get(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/nginx/redirection-hosts/' + id,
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
        var domainsInput = node.getNodeParameter('domains', 0) as IDataObject
        var options = node.getNodeParameter('options', 0) as IDataObject

        if(Object.keys(domainsInput).length == 0) {
            throw new Error('You must add at least one domain')
        } else {
            var domains: string[] = []
            Array.from((domainsInput.domainGroup as any)).forEach((domain: any) => {
                domains.push(domain.domain)
            })

            var response = await node.helpers.httpRequest({
                method: 'POST',
                url: credentials.url + '/api/nginx/redirection-hosts',
                headers: { Authorization: "Bearer " + token },
                json: true,
                body: {
                   domain_names: domains,
                   forward_scheme: node.getNodeParameter('forward_scheme', 0),
                   forward_domain_name: node.getNodeParameter('forward_domain_name', 0),
                   forward_http_code: node.getNodeParameter('forward_http_code', 0),
                   ...options
                },
                ignoreHttpStatusErrors: true
            })

            if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
            return Promise.resolve([node.helpers.returnJsonArray(response)])  
        }
    }

    private static async put(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)
        var domainsInput = node.getNodeParameter('domains', 0) as IDataObject
        var options = node.getNodeParameter('options', 0) as IDataObject

        if(Object.keys(domainsInput).length == 0) {
            throw new Error('You must add at least one domain')
        } else {
            var domains: string[] = []
            Array.from((domainsInput.domainGroup as any)).forEach((domain: any) => {
                domains.push(domain.domain)
            })

            var response = await node.helpers.httpRequest({
                method: 'PUT',
                url: credentials.url + '/api/nginx/redirection-hosts/' + id,
                headers: { Authorization: "Bearer " + token },
                json: true,
                body: {
                   domain_names: domains,
                   ...options
                },
                ignoreHttpStatusErrors: true
            })

            if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
            return Promise.resolve([node.helpers.returnJsonArray(response)])  
        }
    }

    private static async status(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)
        var status = node.getNodeParameter('status', 0)

        var response = await node.helpers.httpRequest({
            method: 'POST',
            url: credentials.url + '/api/nginx/redirection-hosts/' + id + (status ? '/enable' : '/disable'),
            headers: { "Authorization": "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])
    }

    private static async delete(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'DELETE',
            url: credentials.url + '/api/nginx/redirection-hosts/' + id,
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