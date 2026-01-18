import type { Address, AddressFormData } from '../types/address';

// Use relative URLs in development (proxied by Vite) or full URL in production
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

// Backend uses 'name' field, frontend uses 'firstName' and 'lastName'
interface BackendAddress {
    id: number;
    name: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

interface BackendAddressInput {
    name: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

// Convert backend response to frontend format
function toFrontendAddress(backend: BackendAddress): Address {
    const nameParts = backend.name.split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    return {
        id: backend.id,
        firstName,
        lastName,
        email: backend.email,
        phone: backend.phone,
        street: backend.street,
        city: backend.city,
        state: backend.state,
        zipCode: backend.zipCode,
        country: backend.country,
    };
}

// Convert frontend form data to backend format
function toBackendAddress(frontend: AddressFormData): BackendAddressInput {
    return {
        name: `${frontend.firstName} ${frontend.lastName}`.trim(),
        email: frontend.email,
        phone: frontend.phone,
        street: frontend.street,
        city: frontend.city,
        state: frontend.state,
        zipCode: frontend.zipCode,
        country: frontend.country,
    };
}

class AddressService {
    private baseUrl: string;

    constructor() {
        this.baseUrl = `${API_BASE_URL}/api/addresses`;
    }

    async getAll(): Promise<Address[]> {
        const response = await fetch(this.baseUrl);
        if (!response.ok) {
            throw new Error('Failed to fetch addresses');
        }
        const backendAddresses: BackendAddress[] = await response.json();
        return backendAddresses.map(toFrontendAddress);
    }

    async getById(id: number): Promise<Address> {
        const response = await fetch(`${this.baseUrl}/${id}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch address with id ${id}`);
        }
        const backendAddress: BackendAddress = await response.json();
        return toFrontendAddress(backendAddress);
    }

    async create(data: AddressFormData): Promise<Address> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(toBackendAddress(data)),
        });
        if (!response.ok) {
            throw new Error('Failed to create address');
        }
        const backendAddress: BackendAddress = await response.json();
        return toFrontendAddress(backendAddress);
    }

    async update(id: number, data: AddressFormData): Promise<Address> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(toBackendAddress(data)),
        });
        if (!response.ok) {
            throw new Error(`Failed to update address with id ${id}`);
        }
        const backendAddress: BackendAddress = await response.json();
        return toFrontendAddress(backendAddress);
    }

    async delete(id: number): Promise<void> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error(`Failed to delete address with id ${id}`);
        }
    }

    async search(query: string): Promise<Address[]> {
        const response = await fetch(`${this.baseUrl}/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new Error('Failed to search addresses');
        }
        const backendAddresses: BackendAddress[] = await response.json();
        return backendAddresses.map(toFrontendAddress);
    }

    async searchByName(name: string): Promise<Address[]> {
        const response = await fetch(`${this.baseUrl}/search/name?name=${encodeURIComponent(name)}`);
        if (!response.ok) {
            throw new Error('Failed to search addresses by name');
        }
        const backendAddresses: BackendAddress[] = await response.json();
        return backendAddresses.map(toFrontendAddress);
    }

    async searchByCity(city: string): Promise<Address[]> {
        const response = await fetch(`${this.baseUrl}/search/city?city=${encodeURIComponent(city)}`);
        if (!response.ok) {
            throw new Error('Failed to search addresses by city');
        }
        const backendAddresses: BackendAddress[] = await response.json();
        return backendAddresses.map(toFrontendAddress);
    }

    async checkHealth(): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/actuator/health`);
            return response.ok;
        } catch {
            return false;
        }
    }
}

export const addressService = new AddressService();
export default addressService;
