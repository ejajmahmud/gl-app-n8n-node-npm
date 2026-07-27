import { ApplicationError, IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription, NodeConnectionType, NodeExecutionWithMetadata } from 'n8n-workflow';
import { AccessListsExecute, accessListsOperations } from './accessList';
import { DeadHostsExecute, deadHostsOperations } from './deadHost';
import { HealthExecute, healthOperations } from './health';
import { LogsExecute, logsOperations } from './logs';
import { ProxyHostsExecute, proxyHostsOperations } from './proxyHost';
import { RedirectionHostsExecute, redirectionHostsOperations } from './redirectionHost';
import { SettingsExecute, settingsOperations } from './setting';
import { UsersExecute, usersOperations } from './user';
import { CertificatesExecute, certificatesOperations } from './certificate';

export class NginxProxyManager implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Nginx Proxy Manager (NPM)',
		subtitle: '={{ $parameter["operation"] + ": " + $parameter["resource"] }}',
		name: 'nginxProxyManager',
		icon: 'file:npm.svg',
		group: ['transform'],
		version: 1,
		description: 'Interact with your NPM instance',
		defaults: {
			name: 'Nginx Proxy Manager (NPM)'
		},
		usableAsTool: true,
		// eslint-disable-next-line n8n-nodes-base/node-class-description-inputs-wrong-regular-node
		inputs: [NodeConnectionType.Main],
		// eslint-disable-next-line n8n-nodes-base/node-class-description-outputs-wrong
		outputs: [NodeConnectionType.Main],
		credentials: [{
			name: 'nginxProxyManagerApi',
			required: true,
		}],
		requestDefaults: {
			baseURL: '={{ $credentials.url }}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [{
			displayName: 'Resource',
			name: 'resource',
			type: 'options',
			noDataExpression: true,
			options: [{
				name: 'Access List',
				value: 'access_lists',
			}, {
				name: 'Certificate',
				value: 'certificates'
			}, {
				name: 'Dead Host',
				value: 'dead_hosts'
			}, {
				name: 'Health',
				value: 'health',
			}, {
				name: 'Log',
				value: 'logs'
			}, {
				name: 'Proxy Host',
				value: 'proxy_hosts'
			}, {
				name: 'Redirection Host',
				value: 'redirection_hosts'
			}, {
				name: 'Setting',
				value: 'settings'
			}, {
				name: 'User',
				value: 'users'
			}],
			default: 'health',
		},
		...accessListsOperations,
		...deadHostsOperations,
		...healthOperations,
		...logsOperations,
		...proxyHostsOperations,
		...redirectionHostsOperations,
		...settingsOperations,
		...usersOperations,
		...certificatesOperations ]
	}

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][] | NodeExecutionWithMetadata[][] | null> {
		const credentials = await this.getCredentials('nginxProxyManagerApi');

		const loginResponse = await this.helpers.httpRequest({
			method: 'POST',
			url: credentials.url + '/api/tokens',
			body: {
				identity: credentials.email,
				secret: credentials.password
			},
			json: true
		})

		if(!loginResponse) {
			throw new ApplicationError('Login failed: No token received');
		}

		const token = loginResponse.token;

		switch(this.getNodeParameter('resource')) {
			case 'access_lists': return AccessListsExecute.execute(this, credentials, token)
			case 'dead_hosts': return DeadHostsExecute.execute(this, credentials, token)
			case 'health': return HealthExecute.execute(this, credentials, token)
			case 'logs': return LogsExecute.execute(this, credentials, token)
			case 'proxy_hosts': return ProxyHostsExecute.execute(this, credentials, token)
			case 'redirection_hosts': return RedirectionHostsExecute.execute(this, credentials, token)
			case 'settings': return SettingsExecute.execute(this, credentials, token)
			case 'users': return UsersExecute.execute(this, credentials, token)
			case 'certificates': return CertificatesExecute.execute(this, credentials, token)
		}

		return Promise.resolve([this.helpers.returnJsonArray({ success: true, message: this.getNodeParameter('resource')})])
	}
}