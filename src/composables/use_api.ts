import { AUTH_TOKEN_KEY, API_URL } from '@/data/'
import type { IApiResponse } from '@/types/'

// Простая функция для показа ошибок
const toastError = (message: string): void => {
	console.error('API Error:', message)
	// Здесь можно подключить библиотеку уведомлений
}

// Абстрактный интерфейс для HTTP клиента
interface HttpClient {
	get(url: string, config?: any): Promise<any>
	post(url: string, data?: any, config?: any): Promise<any>
	patch(url: string, data?: any, config?: any): Promise<any>
	delete(url: string, config?: any): Promise<any>
	put(url: string, data?: any, config?: any): Promise<any>
}

// Конфигурация для HTTP клиента
interface HttpClientConfig {
	baseURL: string
	headers: Record<string, string>
}

/**
 * Адаптер для Fetch API
 * Реализует интерфейс HttpClient используя встроенный fetch
 */
class FetchAdapter implements HttpClient {
	private baseURL: string
	private headers: Record<string, string>

	constructor(config: HttpClientConfig) {
		this.baseURL = config.baseURL
		this.headers = config.headers
	}

	private getAuthToken(): string | null {
		return AUTH_TOKEN_KEY
	}

    //@ts-ignore
	private addAuthToUrl(url: string): string {
		const authToken = this.getAuthToken()
		if (!authToken) return url
		
		const separator = url.includes('?') ? '&' : '?'
		return `${url}${separator}key=${authToken}`
	}


	private async requestWithoutAuth(url: string, options: RequestInit = {}): Promise<any> {
		const fullUrl = `${this.baseURL}${url}`
		const response = await fetch(fullUrl, {
			...options,
			headers: {
				...this.headers,
				...options.headers,
			},
		})

		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`)
		}

		return {
			data: await response.json(),
			status: response.status,
			statusText: response.statusText,
		}
	}

	async get(url: string, config?: { params?: any }): Promise<any> {
		const authToken = this.getAuthToken()
		
		// Объединяем все параметры включая key
		const allParams = {
			...(config?.params || {}),
			...(authToken && { key: authToken })
		}
		
		let fullUrl = url
		if (Object.keys(allParams).length > 0) {
			const searchParams = new URLSearchParams(allParams).toString()
			fullUrl = `${url}?${searchParams}`
		}
		
		// Передаем URL без дополнительной обработки в request
		return this.requestWithoutAuth(fullUrl, { method: 'GET' })
	}

	async post(url: string, data?: any): Promise<any> {
		const authToken = this.getAuthToken()
		const urlWithAuth = authToken ? `${url}${url.includes('?') ? '&' : '?'}key=${authToken}` : url
		
		return this.requestWithoutAuth(urlWithAuth, {
			method: 'POST',
			body: data ? JSON.stringify(data) : undefined,
		})
	}

	async patch(url: string, data?: any): Promise<any> {
		const authToken = this.getAuthToken()
		const urlWithAuth = authToken ? `${url}${url.includes('?') ? '&' : '?'}key=${authToken}` : url
		
		return this.requestWithoutAuth(urlWithAuth, {
			method: 'PATCH',
			body: data ? JSON.stringify(data) : undefined,
		})
	}

	async delete(url: string, config?: { data?: any }): Promise<any> {
		const authToken = this.getAuthToken()
		const urlWithAuth = authToken ? `${url}${url.includes('?') ? '&' : '?'}key=${authToken}` : url
		
		return this.requestWithoutAuth(urlWithAuth, {
			method: 'DELETE',
			body: config?.data ? JSON.stringify(config.data) : undefined,
		})
	}

	async put(url: string, data?: any): Promise<any> {
		const authToken = this.getAuthToken()
		const urlWithAuth = authToken ? `${url}${url.includes('?') ? '&' : '?'}key=${authToken}` : url
		
		return this.requestWithoutAuth(urlWithAuth, {
			method: 'PUT',
			body: data ? JSON.stringify(data) : undefined,
		})
	}
}

/*
// ПРИМЕР ИНТЕГРАЦИИ AXIOS - раскомментировать при необходимости
// 
// 1. Установить axios: npm install axios
// 2. Добавить импорт: import axios, { AxiosInstance, AxiosError } from 'axios'
// 3. Раскомментировать код ниже
// 4. В ApiClient.getHttpClient() заменить new FetchAdapter() на new AxiosAdapter()

class AxiosAdapter implements HttpClient {
	private instance: AxiosInstance

	constructor(config: HttpClientConfig) {
		this.instance = axios.create(config)
		this.setupInterceptors()
	}

	private getAuthToken(): string | null {
		return localStorage.getItem(AUTH_TOKEN_KEY)
	}

	private addAuthToUrl(url: string): string {
		const authToken = this.getAuthToken()
		if (!authToken) return url
		
		const separator = url.includes('?') ? '&' : '?'
		return `${url}${separator}key=${authToken}`
	}

	async get(url: string, config?: any): Promise<any> {
		const urlWithAuth = this.addAuthToUrl(url)
		return this.instance.get(urlWithAuth, config)
	}

	async post(url: string, data?: any, config?: any): Promise<any> {
		const urlWithAuth = this.addAuthToUrl(url)
		return this.instance.post(urlWithAuth, data, config)
	}

	async patch(url: string, data?: any, config?: any): Promise<any> {
		const urlWithAuth = this.addAuthToUrl(url)
		return this.instance.patch(urlWithAuth, data, config)
	}

	async delete(url: string, config?: any): Promise<any> {
		const urlWithAuth = this.addAuthToUrl(url)
		return this.instance.delete(urlWithAuth, config)
	}

	async put(url: string, data?: any, config?: any): Promise<any> {
		const urlWithAuth = this.addAuthToUrl(url)
		return this.instance.put(urlWithAuth, data, config)
	}

	// Настройка интерцепторов для автоматической обработки ошибок авторизации
	private setupInterceptors(): void {
		// Response interceptor для глобальной обработки ошибок аутентификации
		this.instance.interceptors.response.use(
			(response) => response,
			(error: AxiosError) => {
				if (error.response?.status === 401 || error.response?.status === 403) {
					localStorage.removeItem(AUTH_TOKEN_KEY)
					window.location.href = '/login'
				}
				return Promise.reject(error)
			}
		)
	}

	// Специфичные для axios методы (для доступа к экземпляру)
	public get axiosInstance(): AxiosInstance {
		return this.instance
	}
}

// Дополнительно в responseHandler нужно заменить обработку ошибок:
//
// if (error instanceof Error) {
//     // Обработка HTTP ошибок от fetch
//     if (error.message.includes('HTTP error')) {
//         const status = error.message.match(/status: (\d+)/)?.[1]
//         if (status === '401' || status === '403') {
//             localStorage.removeItem(AUTH_TOKEN_KEY)
//             window.location.href = '/login'
//             return
//         }
//     }
//     toastError(error.message)
// }
//
// НА:
//
// if (axios.isAxiosError(error)) {
//     const errorMessage = error.response?.data?.body || 
//                         error.response?.data?.message || 
//                         error.message || 
//                         'Network error occurred'
//     toastError(errorMessage)
// } else if (error instanceof Error) {
//     toastError(error.message)
// }
*/

/**
 * Singleton класс для управления единственным экземпляром HTTP клиента
 * 
 * - Производительность: создание экземпляра происходит только при необходимости
 * - Кэширование: повторное использование конфигурации, если она не изменилась
 * - Память: один экземпляр на всё приложение
 * - Безопасность: автоматическое обновление при смене токена
 */
class ApiClient {
	private static instance: ApiClient
	private httpClient: HttpClient | null = null
	private currentConfig: HttpClientConfig | null = null

	private constructor() {}

	public static getInstance(): ApiClient {
		if (!ApiClient.instance) {
			ApiClient.instance = new ApiClient()

            const res = fetch(
            'http://109.73.206.144:6969/api/incomes?page=1&limit=10&dateFrom=2025-01-01&dateTo=2025-08-12&key=E6kUTYrYwZq2tN4QEtyzsbEBk3ie', 
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Origin': '*',
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Headers': '*',
                    'Access-Control-Allow-Methods': '*',
                    'Access-Control-Allow-Credentials': 'true',
                    'Access-Control-Allow-Headers': '*',
                    'Access-Control-Allow-Methods': '*',
                    'Access-Control-Allow-Credentials': 'true',
                },
            }
            )
            
            
		}
		return ApiClient.instance
	}

	/**
	 * Получает экземпляр HTTP клиента. Создает новый только если:
	 * - Экземпляр не существует
	 * - Изменилась базовая конфигурация
	 */
    //@ts-ignore
	public getHttpClient(options?: { any_options?: boolean }): HttpClient {
		const newConfig: HttpClientConfig = {
			baseURL: API_URL,
			headers: {
				'Content-Type': 'application/json',
			},
		}

		// Если конфигурация изменилась или экземпляр не создан, создаем новый
		if (!this.httpClient || this.hasConfigChanged(newConfig)) {
			this.httpClient = new FetchAdapter(newConfig)
			this.currentConfig = newConfig
		}

		return this.httpClient
	}

	private hasConfigChanged(newConfig: HttpClientConfig): boolean {
		if (!this.currentConfig) return true
		
		return this.currentConfig.baseURL !== newConfig.baseURL
	}

	/**
	 * Принудительно пересоздает экземпляр HTTP клиента
	 * Полезно при критических изменениях конфигурации
	 */
	public refreshInstance(): void {
		this.httpClient = null
		this.currentConfig = null
	}
}

// Типы для HTTP методов
type HttpMethod = 'get' | 'post' | 'patch' | 'delete' | 'put'

interface ApiClientMethods {
	get: (url: string, params?: any) => Promise<IApiResponse | undefined>
	post: (url: string, body?: any) => Promise<IApiResponse | undefined>
	patch: (url: string, body?: any) => Promise<IApiResponse | undefined>
	delete: (url: string, body?: any) => Promise<IApiResponse | undefined>
	put: (url: string, body?: any) => Promise<IApiResponse | undefined>
}

export const use_api = (options?: { any_options?: boolean }): ApiClientMethods => {
	const apiClient = ApiClient.getInstance()
	const api = apiClient.getHttpClient(options)

	const responseHandler = async (
		url: string, 
		method: HttpMethod, 
		body?: any
	): Promise<IApiResponse | undefined> => {
		try {
			let response
			
			// Типобезопасный вызов методов fetch
			switch (method) {
				case 'get':
					response = await api.get(url, { params: body })
					break
				case 'post':
					response = await api.post(url, body)
					break
				case 'patch':
					response = await api.patch(url, body)
					break
				case 'delete':
					response = await api.delete(url, body ? { data: body } : undefined)
					break
				case 'put':
					response = await api.put(url, body)
					break
				default:
					throw new Error(`Unsupported HTTP method: ${method}`)
			}

			// Проверка на 403 статус в данных ответа (legacy поддержка)
			// if (response?.data?.status === 403) {
			// 	localStorage.removeItem(AUTH_TOKEN_KEY)
			// 	window.location.href = '/login'
			// 	return
			// }

			// Обработка ошибок приложения
			if (response?.data?.status === 'error') {
				const errorMessage = response.data.hasOwnProperty('error_message')
					? `${response.data.body}<br>${response.data.error_message}`
					: response.data.body

				toastError(errorMessage)
				return response.data
			}

			// Пример использования опций
			if (options?.any_options) {
				// Здесь можно добавить любую дополнительную обработку ответа
				console.log('Дополнительные опции обработки включены')
			}

			return response.data
		} catch (error) {
			console.error(`API Error [${method.toUpperCase()} ${url}]:`, error)
			
			// Типобезопасная обработка ошибок
			if (error instanceof Error) {
				toastError(error.message)
			} else {
				toastError('An unexpected error occurred')
			}
			
			// Возвращаем undefined для обозначения ошибки
			return undefined
		}
	}

	return {
		get: (url: string, params?: any) => responseHandler(url, 'get', params),
		post: (url: string, body?: any) => responseHandler(url, 'post', body),
		patch: (url: string, body?: any) => responseHandler(url, 'patch', body),
		delete: (url: string, body?: any) => responseHandler(url, 'delete', body),
		put: (url: string, body?: any) => responseHandler(url, 'put', body),
	}
}

/**
 * Утилитарная функция для принудительного обновления API клиента
 * Полезно при глобальных изменениях конфигурации
 * 
 * @example
 * ```typescript
 * // После изменения конфигурации
 * refreshApiClient() // Пересоздает HTTP client
 * ```
 */
export const refreshApiClient = (): void => {
	ApiClient.getInstance().refreshInstance()
}