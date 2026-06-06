type RequestBody = Record<string, unknown>;

export class ApiService {
  constructor(
    private readonly baseUrl = 'http://localhost:5010',
    private readonly token?: string,
  ) {}

  register(body: RequestBody) {
    return this.post('/auth/register', body);
  }

  login(body: RequestBody) {
    return this.post('/auth/login', body);
  }

  restaurants() {
    return this.get('/restaurants');
  }

  restaurant(id: string) {
    return this.get(`/restaurants/${id}`);
  }

  menu(restaurantId: string) {
    return this.get(`/restaurants/${restaurantId}/menu`);
  }

  addCartItem(body: RequestBody) {
    return this.post('/cart/items', body);
  }

  cart() {
    return this.get('/cart');
  }

  validateCoupon(code: string) {
    return this.post('/coupons/validate', {code});
  }

  createOrder(body: RequestBody) {
    return this.post('/orders', body);
  }

  myOrders() {
    return this.get('/orders/my');
  }

  order(id: string) {
    return this.get(`/orders/${id}`);
  }

  updateOrderStatus(id: string, status: string) {
    return this.patch(`/orders/${id}/status`, {status});
  }

  createPaymentIntent(body: RequestBody) {
    return this.post('/payments/create-intent', body);
  }

  private async get(path: string) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: this.headers(),
    });
    return this.decode(response);
  }

  private async post(path: string, body: RequestBody) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(body),
    });
    return this.decode(response);
  }

  private async patch(path: string, body: RequestBody) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'PATCH',
      headers: this.headers(),
      body: JSON.stringify(body),
    });
    return this.decode(response);
  }

  private headers() {
    return {
      'Content-Type': 'application/json',
      ...(this.token ? {Authorization: `Bearer ${this.token}`} : {}),
    };
  }

  private async decode(response: Response) {
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message ?? 'Request failed');
    }
    return payload;
  }
}
