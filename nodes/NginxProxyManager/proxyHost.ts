import { IDataObject, IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const proxyHostsOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'proxy_hosts' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-options-type-unsorted-items
        options: [{
            name: 'Get Many',
            value: 'get_many',
            action: 'Get all the proxy hosts',
            description: 'Get all the proxy hosts'
        }, {
            name: 'Get',
            value: 'get',
            action: 'Get one proxy hosts',
            description: 'Get one proxy hosts'
        }, {
            name: 'Create',
            value: 'post',
            action: 'Create a new proxy host',
            description: 'Create a new proxy host'
        }, {
            name: 'Update',
            value: 'put',
            action: 'Update an proxy host',
            description: 'Update an proxy host'
        }, {
            name: 'Status',
            value: 'status',
            action: 'Change the proxy host status',
            description: 'Change the proxy host status'
        }, {
            name: 'Delete',
            value: 'delete',
            action: 'Delete an proxy host',
            description: 'Delete an proxy host'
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
				resource: [ 'proxy_hosts' ],
				operation: [ 'get', 'put', 'delete', 'status' ],
			},
		},
		default: '',
	},

    {
        displayName: 'Domain Names',
        name: 'domains',
        type: 'fixedCollection',
        default: {},
        required: true,
        displayOptions: {
            show: {
                resource: [ 'proxy_hosts' ],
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
		displayName: 'Forward Host',
		name: 'forward_host',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: [ 'proxy_hosts' ],
				operation: [ 'post' ],
			},
		},
		default: '',
	},
    {
		displayName: 'Forward Port',
		name: 'forward_port',
		type: 'number',
		required: true,
		displayOptions: {
			show: {
				resource: [ 'proxy_hosts' ],
				operation: [ 'post' ],
			},
		},
		default: '',
	},
    {
        displayName: 'Forward Scheme',
        name: 'forward_scheme',
        type: 'options',
        default: 'http',
        displayOptions: {
			show: {
				resource: [ 'proxy_hosts' ],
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
        ]
    },
    {
        displayName: 'Options',
        name: 'options',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                resource: [ 'proxy_hosts' ],
                operation: [ 'post' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-collection-type-unsorted-items
        options: [
            {
                displayName: 'Access List ID',
                name: 'access_list_id',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'Certificate ID',
                name: 'certificate_id',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'SSL Forced',
                name: 'ssl_forced',
                type: 'boolean',
                default: false,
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
            {
                displayName: 'Allow Websocket Upgrade',
                name: 'allow_websocket_upgrade',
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
                displayName: 'Forward Scheme',
                name: 'forward_scheme',
                type: 'options',
                default: 'http',
                options: [
                    {
                        name: 'HTTP',
                        value: 'http',
                    },
                    {
                        name: 'HTTPS',
                        value: 'https',
                    },
                ]
            },
            {
                displayName: 'Enabled',
                name: 'enabled',
                type: 'boolean',
                default: true,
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
                displayName: 'Locations',
                name: 'locations',
                type: 'fixedCollection',
                default: {},
                required: true,
                typeOptions: {
                    multipleValues: true
                },
                options: [
                    {
                        displayName: '',
                        name: 'locationGroup',
                        values: [
                            {
                                displayName: 'Path',
                                name: 'path',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Forward Scheme',
                                name: 'forward_scheme',
                                type: 'options',
                                default: 'http',
                                options: [
                                    {
                                        name: 'HTTP',
                                        value: 'http',
                                    },
                                    {
                                        name: 'HTTPS',
                                        value: 'https',
                                    },
                                ]
                            },
                            {
                                displayName: 'Forward Host',
                                name: 'forward_host',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Forward Port',
                                name: 'forward_port',
                                type: 'number',
                                required: true,
                                default: 0,
                            },
                            {
                                displayName: 'Advanced Config',
                                name: 'advanced_config',
                                type: 'string',
                                default: '',
                                typeOptions: {
                                    rows: 5
                                }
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
                resource: [ 'proxy_hosts' ],
                operation: [ 'put' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-collection-type-unsorted-items
        options: [
            {
                displayName: 'Forward Host',
                name: 'forward_host',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Forward Port',
                name: 'porward_port',
                type: 'number',
                default: '',
            },
            {
                displayName: 'Access List ID',
                name: 'access_list_id',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'Certificate ID',
                name: 'certificate_id',
                type: 'number',
                default: 0,
            },
            {
                displayName: 'SSL Forced',
                name: 'ssl_forced',
                type: 'boolean',
                default: false,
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
            {
                displayName: 'Allow Websocket Upgrade',
                name: 'allow_websocket_upgrade',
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
                displayName: 'Forward Scheme',
                name: 'forward_scheme',
                type: 'options',
                default: 'http',
                options: [
                    {
                        name: 'HTTP',
                        value: 'http',
                    },
                    {
                        name: 'HTTPS',
                        value: 'https',
                    },
                ]
            },
            {
                displayName: 'Enabled',
                name: 'enabled',
                type: 'boolean',
                default: true,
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
                displayName: 'Locations',
                name: 'locations',
                type: 'fixedCollection',
                default: {},
                required: true,
                typeOptions: {
                    multipleValues: true
                },
                options: [
                    {
                        displayName: '',
                        name: 'locationGroup',
                        values: [
                            {
                                displayName: 'Path',
                                name: 'path',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Forward Scheme',
                                name: 'forward_scheme',
                                type: 'options',
                                default: 'http',
                                options: [
                                    {
                                        name: 'HTTP',
                                        value: 'http',
                                    },
                                    {
                                        name: 'HTTPS',
                                        value: 'https',
                                    },
                                ]
                            },
                            {
                                displayName: 'Forward Host',
                                name: 'forward_host',
                                type: 'string',
                                required: true,
                                default: '',
                            },
                            {
                                displayName: 'Forward Port',
                                name: 'forward_port',
                                type: 'number',
                                required: true,
                                default: 0,
                            },
                            {
                                displayName: 'Advanced Config',
                                name: 'advanced_confif',
                                type: 'string',
                                default: '',
                                typeOptions: {
                                    rows: 5
                                }
                            },
                        ],
                    }
                ],
            },
        ]
    },

    {
        displayName: 'Enabled',
        name: 'status',
        type: 'boolean',
        default: true,
        displayOptions: {
            show: {
                resource: [ 'proxy_hosts'],
                operation: [ 'status' ],
            },
        }
    },

    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        default: {},
        placeholder: 'Add Field',
        displayOptions: {
            show: {
                resource: [ 'proxy_hosts'],
                operation: [ 'get_many', 'get' ],
            },
        },
        options: [{
            displayName: 'Expand Owner',
            name: 'owner',
            type: 'boolean',
            default: false
        }, {
            displayName: 'Expand Access List',
            name: 'access_list',
            type: 'boolean',
            default: false,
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


export class ProxyHostsExecute {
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
            url: credentials.url + '/api/nginx/proxy-hosts',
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
            url: credentials.url + '/api/nginx/proxy-hosts/' + id,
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

            Object.entries(options).forEach((option) => {
                if(option[0] == 'locations') {
                    options['locations'] = (option[1] as any).locationGroup
                }
            })

            var response = await node.helpers.httpRequest({
                method: 'POST',
                url: credentials.url + '/api/nginx/proxy-hosts',
                headers: { Authorization: "Bearer " + token },
                json: true,
                body: {
                   domain_names: domains,
                   forward_host: node.getNodeParameter('forward_host', 0),
                   forward_port: node.getNodeParameter('forward_port', 0),
                   forward_scheme: node.getNodeParameter('forward_scheme', 0),
                   ...options
                },
                ignoreHttpStatusErrors: true
            })

            if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
            return Promise.resolve([node.helpers.returnJsonArray(response)])  
        }
    }

    private static async put(node: IExecuteFunctions, credentials: any, token: string) {
        var domainsInput = node.getNodeParameter('domains', 0) as IDataObject
        var options = node.getNodeParameter('options', 0) as IDataObject
        var id = node.getNodeParameter('id', 0)

        if(Object.keys(domainsInput).length == 0) {
            throw new Error('You must add at least one domain')
        } else {
            var domains: string[] = []
            Array.from((domainsInput.domainGroup as any)).forEach((domain: any) => {
                domains.push(domain.domain)
            })

            Object.entries(options).forEach((option) => {
                if(option[0] == 'locations') {
                    options['locations'] = (option[1] as any).locationGroup
                }
            })

            var response = await node.helpers.httpRequest({
                method: 'PUT',
                url: credentials.url + '/api/nginx/proxy-hosts/' + id,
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
            url: credentials.url + '/api/nginx/proxy-hosts/' + id + (status ? '/enable' : '/disable'),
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
            url: credentials.url + '/api/nginx/proxy-hosts/' + id,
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