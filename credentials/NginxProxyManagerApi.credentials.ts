import {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,

} from 'n8n-workflow';

export class NginxProxyManagerApi implements ICredentialType {
	name = 'nginxProxyManagerApi';
	displayName = 'Nginx Proxy Manager (NPM) API';
	icon: Icon = { light: 'file:npm.svg', dark: 'file:npm.svg' };
	properties: INodeProperties[] = [
		{
			displayName: 'Base URL',
			name: 'url',
			type: 'string',
			default: '',
			required: true
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
			required: true
		},
		{
			displayName: 'Password',
			name: 'password',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true
		},
		{
			displayName: 'Let\'s encrypt email',
			name: 'letsencrypt_email',
			type: 'string',
			default: '',
			description: 'The email for the subscription to let\'s encrypt certificates',
			required: true,
		},
		{
			displayName: 'Let\'s encrypt agreement',
			name: 'letsencrypt_agree',
			type: 'boolean',
			default: false,
			description: 'You must agree with the let\s encrypt policy. You can find it here: https://letsencrypt.org/repository/',
			required: true
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			body: {
				identity: '={{ $credentials["email"] }}',
				secret: '={{ $credentials["password"] }}',
			},
			headers: {
				"Content-Type": "application/json"
			}
		}
	};

	test: ICredentialTestRequest = {
		request: {
			method: 'POST',
			baseURL: '={{$credentials.url}}',
			url: '/api/tokens',
			body: {
				identity: '={{ $credentials["email"] }}',
				secret: '={{ $credentials["password"] }}',
			},
			headers: {
				"Content-Type": "application/json"
			}
		}
	};
}	