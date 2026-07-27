import { IDataObject, IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const certificatesOperations: INodeProperties[] = [ 
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'certificates' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-options-type-unsorted-items
        options: [{
            name: 'Get Many',
            value: 'get_many',
            action: 'Get all the certificates',
            description: 'Get all the certificates'
        }, {
            name: 'Get',
            value: 'get',
            action: 'Get one certificates',
            description: 'Get one certificates'
        },  {
            name: 'Create (with Let\'s Encrypt)',
            value: 'post_le',
            action: 'Create a new certificate with let\s encrypt',
            description: 'Create a new certificate with lets encrypt'
        }, {
            name: 'Create (Using Custom)',
            value: 'post_cu',
            action: 'Create a new certificate custom',
            description: 'Create a new certificate custom'
        }, {
            name: 'Delete',
            value: 'delete',
            action: 'Delete an certificate',
            description: 'Delete an certificate'
        }, {
            name: 'Test Reachability',
            value: 'test',
            action: 'Test the reachability of a domain',
            description: 'Test the reachability of a domain'
        }, {
            name: 'Renew Certificate',
            value: 'renew',
            action: 'Renew the certificate',
            description: 'Review the certificate'
        }, {
            name: 'Download Certificate',
            value: 'download',
            action: 'Download the certificate',
            description: 'Download the certificate'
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
				resource: [ 'certificates' ],
				operation: [ 'get', 'delete', 'renew', 'download' ],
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
                resource: [ 'certificates' ],
                operation: [ 'post_le', 'post_cu', 'test' ],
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
            }
        ],
    },
    /* {
        displayName: 'Use a DNS Challenge',
        name: 'usedns',
        type: 'boolean',
        default: false,
        required: false,
        displayOptions: {
            show: {
                resource: [ 'certificates' ],
                operation: [ 'post_le' ],
            },
        },
    },
    
    {
        name: 'provider',
        type: 'options',
        displayName: 'DNS Provider',
        required: true,
        default: '',
        options: [
            { name: 'ACME-DNS', value: 'acmedns' },
            { name: 'Active24', value: 'active24' },
            { name: 'Akamai Edge DNS', value: 'edgedns' },
            { name: 'Aliyun', value: 'aliyun' },
            { name: 'Azure', value: 'azure' },
            { name: 'Beget', value: 'beget' },
            { name: 'bunny.net', value: 'bunny' },
            { name: 'Cloudflare', value: 'cloudflare' },
            { name: 'ClouDNS', value: 'cloudns' },
            { name: 'CloudXNS', value: 'cloudxns' },
            { name: 'Constellix', value: 'constellix' },
            { name: 'Core Networks', value: 'corenetworks' },
            { name: 'cPanel', value: 'cpanel' },
            { name: 'deSEC', value: 'desec' },
            { name: 'DigitalOcean', value: 'digitalocean' },
            { name: 'DirectAdmin', value: 'directadmin' },
            { name: 'DNS Made Easy', value: 'dnsmadeeasy' },
            { name: 'DNSimple', value: 'dnsimple' },
            { name: 'DnsMulti', value: 'dnsmulti' },
            { name: 'DNSPod', value: 'dnspod' },
            { name: 'DomainOffensive (do.de)', value: 'domainoffensive' },
            { name: 'Domeneshop', value: 'domeneshop' },
            { name: 'DuckDNS', value: 'duckdns' },
            { name: 'Dynu', value: 'dynu' },
            { name: 'easyDNS', value: 'easydns' },
            { name: 'EuroDNS', value: 'eurodns' },
            { name: 'FreeDNS', value: 'freedns' },
            { name: 'Gandi Live DNS', value: 'gandi' },
            { name: 'Gcore DNS', value: 'gcore' },
            { name: 'GoDaddy', value: 'godaddy' },
            { name: 'Google', value: 'google' },
            { name: 'GoogleDomainsDNS', value: 'googledomains' },
            { name: 'Hetzner', value: 'hetzner' },
            { name: 'Hosting.nl', value: 'hostingnl' },
            { name: 'Hover', value: 'hover' },
            { name: 'Hurricane Electric', value: 'he' },
            { name: 'Infomaniak', value: 'infomaniak' },
            { name: 'INWX', value: 'inwx' },
            { name: 'IONOS', value: 'ionos' },
            { name: 'ISPConfig', value: 'ispconfig' },
            { name: 'Isset', value: 'isset' },
            { name: 'Joker', value: 'joker' },
            { name: 'LeaseWeb', value: 'leaseweb' },
            { name: 'Linode', value: 'linode' },
            { name: 'Loopia', value: 'loopia' },
            { name: 'LuaDNS', value: 'luadns' },
            { name: 'mijn.host', value: 'mijnhost' },
            { name: 'Namecheap', value: 'namecheap' },
            { name: 'netcup', value: 'netcup' },
            { name: 'Njalla', value: 'njalla' },
            { name: 'NS1', value: 'nsone' },
            { name: 'Oracle Cloud Infrastructure DNS', value: 'oci' },
            { name: 'OVH', value: 'ovh' },
            { name: 'Plesk', value: 'plesk' },
            { name: 'Porkbun', value: 'porkbun' },
            { name: 'PowerDNS', value: 'powerdns' },
            { name: 'reg.ru', value: 'regru' },
            { name: 'RFC 2136', value: 'rfc2136' },
            { name: 'rockenstein AG', value: 'rockenstein' },
            { name: 'Route 53 (Amazon)', value: 'route53' },
            { name: 'Strato', value: 'strato' },
            { name: 'Tencent Cloud', value: 'tencentcloud' },
            { name: 'Timeweb Cloud', value: 'timeweb' },
            { name: 'TransIP', value: 'transip' },
            { name: 'Vultr', value: 'vultr' },
            { name: 'Websupport.sk', value: 'websupport' },
            { name: 'Wedos', value: 'wedos' },
            { name: 'ZoneEdit', value: 'zoneedit' }
        ],
        displayOptions: {
            show: {
                resource: [ 'certificates' ],
                operation: [ 'post_le' ],
                usedns: [ true ],
            },
        },
    },
    ...DNSProviderHandler.DNS_PROVIDERS_LIST,
    {
        displayName: 'Propagation seconds',
        type: 'number',
        default: 0,
        name: 'propagation',
        displayOptions: {
            show: {
                resource: [ 'certificates' ],
                operation: [ 'post_le' ],
                usedns: [ true ],
            },
        },
    }, */

    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        default: {},
        placeholder: 'Add Field',
        displayOptions: {
            show: {
                resource: [ 'certificates'],
                operation: [ 'get_many', 'get' ],
            },
        },
        options: [{
            displayName: 'Expand Owner',
            name: 'owner',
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

export class CertificatesExecute {
    static async execute(node: IExecuteFunctions, credentials: any, token: string) {
        switch(node.getNodeParameter('operation', 0).toString()) {
            case 'get_many': return this.get_many(node, credentials, token)
            case 'get': return this.get(node, credentials, token)
            case 'post_le': return this.post_le(node, credentials, token)//return node.getNodeParameter('usedns', 0) ? this.post_le_dns(node, credentials, token) : this.post_le(node, credentials, token)
            case 'post_cu': return this.post_cu(node, credentials, token)
            case 'delete': return this.delete(node, credentials, token)
            case 'test': return this.test_reachability(node, credentials, token)
            case 'renew': return this.renew_certificate(node, credentials, token)
            case 'download': return this.download_certificate(node, credentials, token)
        }

        throw new Error('General error')
    }

    private static async get_many(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/nginx/certificates',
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
            url: credentials.url + '/api/nginx/certificates/' + id,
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

    private static async post_le(node: IExecuteFunctions, credentials: any, token: string) {
        var domainsInput = node.getNodeParameter('domains', 0) as IDataObject

        if(credentials.letsencrypt_agree == false || credentials.letsencrypt_email == '') {
            throw new Error('Either the let\'s encrypt email or the agreement is missing. Check the credentials')
        }

        if(Object.keys(domainsInput).length == 0) {
            throw new Error('You must add at least one domain')
        } else {
            var domains: string[] = []
            Array.from((domainsInput.domainGroup as any)).forEach((domain: any) => {
                domains.push(domain.domain)
            })

            var response = await node.helpers.httpRequest({
                method: 'POST',
                url: credentials.url + '/api/nginx/certificates',
                headers: { Authorization: "Bearer " + token },
                json: true,
                body: {
                    domain_names: domains,
                    provider: 'letsencrypt',
                    meta: {
                        letsencrypt_agree: credentials.letsencrypt_agree,
                        letsencrypt_email: credentials.letsencrypt_email
                    }
                },
                ignoreHttpStatusErrors: true
            })

            if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
            return Promise.resolve([node.helpers.returnJsonArray(response)])          
        }
    }

    /* private static async post_le_dns(node: IExecuteFunctions, credentials: any, token: string) {
        var domainsInput = node.getNodeParameter('domains', 0) as IDataObject

        if(credentials.letsencrypt_agree == false || credentials.letsencrypt_email == '') {
            throw new Error('Either the let\'s encrypt email or the agreement is missing. Check the credentials')
        }

        if(Object.keys(domainsInput).length == 0) {
            throw new Error('You must add at least one domain')
        } else {
            var domains: string[] = []
            Array.from((domainsInput.domainGroup as any)).forEach((domain: any) => {
                domains.push(domain.domain)
            })

            //const dnsCredential = node.getKnownNodeTypes()
            //node.logger.info(JSON.stringify(dnsCredential))
            //const executedata = node.getExecuteData()
            //node.logger.info(JSON.stringify(executedata))

            node.logger.info(JSON.stringify(node.getCredentials('nginxProxyManagerACMEDNSApi', 1)))
            node.logger.info(JSON.stringify(credentials))

            return Promise.resolve([node.helpers.returnJsonArray([])])
        }
    } */

    private static async post_cu(node: IExecuteFunctions, credentials: any, token: string) {
        return Promise.resolve([node.helpers.returnJsonArray([])])
    }

    private static async delete(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'DELETE',
            url: credentials.url + '/api/nginx/certificates/' + id,
            headers: { Authorization: "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])  
    }

    private static async test_reachability(node: IExecuteFunctions, credentials: any, token: string) {
        var domainsInput = node.getNodeParameter('domains', 0) as IDataObject

        if(credentials.letsencrypt_agree == false || credentials.letsencrypt_email == '') {
            throw new Error('Either the let\'s encrypt email or the agreement is missing. Check the credentials')
        }

        if(Object.keys(domainsInput).length == 0) {
            throw new Error('You must add at least one domain')
        } else {
            var domains: string = ''
            Array.from((domainsInput.domainGroup as any)).forEach((domain: any) => {
                domains += '%22' + domain.domain + '%22,'
            })

            domains = domains.slice(0, -1)
            node.logger.info(JSON.stringify({
                domains: '%5B' + domains + '%5D'
            }))
            var response = await node.helpers.httpRequest({
                method: 'GET',
                url: credentials.url + '/api/nginx/certificates/test-http?domains=%5B'+domains+'%5D',
                headers: { Authorization: "Bearer " + token },
                json: false,
                ignoreHttpStatusErrors: true
            })

            if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
            return Promise.resolve([node.helpers.returnJsonArray(response)])          
        }
    }

    private static async renew_certificate(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'POST',
            url: credentials.url + '/api/nginx/certificates/' + id + '/renew',
            headers: { Authorization: "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])
    }

    private static async download_certificate(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/nginx/certificates/' + id + '/download',
            headers: { Authorization: "Bearer " + token },
            json: false,
            ignoreHttpStatusErrors: true,
            encoding: 'stream'
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        
        const binaryData = await node.helpers.prepareBinaryData(response, 'certificate');
        return [
            [
                {
                    json: {},
                    binary: {
                        data: binaryData,
                    },
                },
            ],
        ];

    }

    private static parseOptional(optionals: IDataObject) {
        var value: string = ""

        Object.entries(optionals).forEach((parameter) => {
            if(parameter[1] == true && parameter[0] != 'query') value += parameter[0] + ','
        })

        return value;
    } 
}