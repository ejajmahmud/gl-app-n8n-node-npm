import { IDataObject, IExecuteFunctions, INodeProperties } from "n8n-workflow";

export const usersOperations: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: [ 'users' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-options-type-unsorted-items
        options: [{
            name: 'Get Many',
            value: 'get_many',
            action: 'Get all the users',
            description: 'Get all the users'
        }, {
            name: 'Get',
            value: 'get',
            action: 'Get one user',
            description: 'Get one user'
        }, {
            name: 'Create',
            value: 'post',
            action: 'Create a new user',
            description: 'Create a new user'
        }, {
            name: 'Update',
            value: 'put',
            action: 'Update a user',
            description: 'Update a user'
        }, {
            name: 'Update Permissions',
            value: 'permissions',
            action: 'Update a user permissions',
            description: 'Update a user permissions'
        }, {
            name: 'Update Password',
            value: 'password',
            action: 'Update a user password',
            description: 'Update a user password'
        }, {
            name: 'Delete',
            value: 'delete',
            action: 'Delete an user',
            description: 'Delete a user'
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
				resource: [ 'users' ],
				operation: [ 'get', 'put', 'permissions', 'password', 'delete' ],
			},
		},
		default: '',
	},

    {
        displayName: 'Email',
        type: 'string',
        placeholder: 'name@email.com',
        name: 'email',
        required: true,
        displayOptions: {
			show: {
				resource: [ 'users' ],
				operation: [ 'post' ],
			},
		},
		default: '',
    },
    {
        displayName: 'Name',
        type: 'string',
        name: 'name',
        required: true,
        displayOptions: {
			show: {
				resource: [ 'users' ],
				operation: [ 'post' ],
			},
		},
		default: '',
    },
    {
        displayName: 'Nickname',
        type: 'string',
        name: 'nickname',
        required: true,
        displayOptions: {
			show: {
				resource: [ 'users' ],
				operation: [ 'post' ],
			},
		},
		default: '',
    },
    {
        displayName: 'Disabled',
        type: 'boolean',
        name: 'is_disabled',
        required: true,
        displayOptions: {
			show: {
				resource: [ 'users' ],
				operation: [ 'post' ],
			},
		},
		default: false,
    },
    {
        displayName: 'Admin',
        type: 'boolean',
        name: 'is_admin',
        required: true,
        displayOptions: {
			show: {
				resource: [ 'users' ],
				operation: [ 'post' ],
			},
		},
		default: false,
    },

    {
        displayName: 'Options',
        name: 'options',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                resource: [ 'users' ],
                operation: [ 'put' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-collection-type-unsorted-items
        options: [
            {
                displayName: 'Email',
                type: 'string',
                placeholder: 'name@email.com',
                name: 'email',
                default: '',
            },
            {
                displayName: 'Name',
                type: 'string',
                name: 'name',
                default: '',
            },
            {
                displayName: 'Nickname',
                type: 'string',
                name: 'nickname',
                default: '',
            },
            {
                displayName: 'Disabled',
                type: 'boolean',
                name: 'is_disabled',
                default: false,
            },
            {
                displayName: 'Admin',
                type: 'boolean',
                name: 'is_admin',
                default: false,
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
                resource: [ 'users' ],
                operation: [ 'permissions' ],
            },
        },
        // eslint-disable-next-line n8n-nodes-base/node-param-collection-type-unsorted-items
        options: [
            {
                displayName: 'Visibility',
                type: 'options',
                name: 'visibility',
                options: [
                    {
                        name: 'Created Item Only',
                        value: 'user',
                    },
                    {
                        name: 'All Item',
                        value: 'all'
                    }
                ],
                default: 'all',
            },
            {
                displayName: 'Proxy Hosts',
                type: 'options',
                name: 'proxy_hosts',
                options: [
                    {
                        name: 'Manage',
                        value: 'manage',
                    },
                    {
                        name: 'View Only',
                        value: 'view'
                    },
                    {
                        name: 'Hidden',
                        value: 'hidden'
                    }
                ],
                default: 'manage',
            },
            {
                displayName: 'Redirection Hosts',
                type: 'options',
                name: 'redirection_hosts',
                options: [
                    {
                        name: 'Manage',
                        value: 'manage',
                    },
                    {
                        name: 'View Only',
                        value: 'view'
                    },
                    {
                        name: 'Hidden',
                        value: 'hidden'
                    }
                ],
                default: 'manage',
            },
            {
                displayName: 'Dead Hosts',
                type: 'options',
                name: 'dead_hosts',
                options: [
                    {
                        name: 'Manage',
                        value: 'manage',
                    },
                    {
                        name: 'View Only',
                        value: 'view'
                    },
                    {
                        name: 'Hidden',
                        value: 'hidden'
                    }
                ],
                default: 'manage',
            },
            {
                displayName: 'Streams',
                type: 'options',
                name: 'streams',
                options: [
                    {
                        name: 'Manage',
                        value: 'manage',
                    },
                    {
                        name: 'View Only',
                        value: 'view'
                    },
                    {
                        name: 'Hidden',
                        value: 'hidden'
                    }
                ],
                default: 'manage',
            },
            {
                displayName: 'Access Lists',
                type: 'options',
                name: 'access_lists',
                options: [
                    {
                        name: 'Manage',
                        value: 'manage',
                    },
                    {
                        name: 'View Only',
                        value: 'view'
                    },
                    {
                        name: 'Hidden',
                        value: 'hidden'
                    }
                ],
                default: 'manage',
            },
            {
                displayName: 'SSL Certificates',
                type: 'options',
                name: 'certificates',
                options: [
                    {
                        name: 'Manage',
                        value: 'manage',
                    },
                    {
                        name: 'View Only',
                        value: 'view'
                    },
                    {
                        name: 'Hidden',
                        value: 'hidden'
                    }
                ],
                default: 'manage',
            },
        ]
    },

    {
		displayName: 'Password',
		name: 'password',
		type: 'string',
		required: true,
        typeOptions: {
            password: true
        },
		displayOptions: {
			show: {
				resource: [ 'users' ],
				operation: [ 'password' ],
			},
		},
		default: '',
	},
]

export class UsersExecute {
    static async execute(node: IExecuteFunctions, credentials: any, token: string) {
        switch(node.getNodeParameter('operation', 0).toString()) {
            case 'get_many': return this.get_many(node, credentials, token)
            case 'get': return this.get(node, credentials, token)
            case 'post': return this.post(node, credentials, token)
            case 'put': return this.put(node, credentials, token)
            case 'permissions': return this.permissions(node, credentials, token)
            case 'password': return this.password(node, credentials, token)
            case 'delete': return this.delete(node, credentials, token)
        }

        throw new Error('General error')
    }

    private static async get_many(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/users',
            headers: { Authorization: "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])    
    } 

    private static async get(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'GET',
            url: credentials.url + '/api/users/' + id,
            headers: { Authorization: "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])    
    }

    private static async post(node: IExecuteFunctions, credentials: any, token: string) {
        var response = await node.helpers.httpRequest({
            method: 'POST',
            url: credentials.url + '/api/users',
            headers: { Authorization: "Bearer " + token },
            json: true,
            body: {
                email: node.getNodeParameter('email', 0),
                name: node.getNodeParameter('name', 0),
                nickname: node.getNodeParameter('nickname', 0),
                is_disabled: node.getNodeParameter('is_disabled', 0),
                roles: node.getNodeParameter('is_admin', 0, false) ? ['admin'] : []
            },
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])   
    }

    private static async put(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)
        var options = node.getNodeParameter('options', 0) as IDataObject

        Object.entries(options).forEach((option) => {
            if(option[0] == 'is_admin') {
                options['roles'] = option[1] ? ['admin'] : []
            }
        })
        const { ['is_admin']: _, ...newOptions } = options

        var response = await node.helpers.httpRequest({
            method: 'PUT',
            url: credentials.url + '/api/users/' + id,
            headers: { Authorization: "Bearer " + token },
            json: true,
            body: newOptions,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])   
    }

    private static async permissions(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)
        var options = node.getNodeParameter('options', 0) as IDataObject

        var response = await node.helpers.httpRequest({
            method: 'PUT',
            url: credentials.url + '/api/users/' + id + '/permissions',
            headers: { Authorization: "Bearer " + token },
            json: true,
            body: options,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])   
    }

    private static async password(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'PUT',
            url: credentials.url + '/api/users/' + id + '/auth',
            headers: { Authorization: "Bearer " + token },
            json: true,
            body: {
                type: 'password',
                secret: node.getNodeParameter('password', 0)
            },
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])   
    }

    private static async delete(node: IExecuteFunctions, credentials: any, token: string) {
        var id = node.getNodeParameter('id', 0)

        var response = await node.helpers.httpRequest({
            method: 'DELETE',
            url: credentials.url + '/api/users/' + id,
            headers: { Authorization: "Bearer " + token },
            json: true,
            ignoreHttpStatusErrors: true
        })

        if(response.error) Promise.reject([node.helpers.returnJsonArray(response.error)])
        return Promise.resolve([node.helpers.returnJsonArray(response)])    
    } 
}