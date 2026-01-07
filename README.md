# DanLogistics - Modern Logistics Management Platform

A comprehensive logistics web application built with modern technologies and microservices architecture.

## Technology Stack

### Backend
- **Framework**: .NET 9 with C#
- **Architecture**: Clean Architecture + Vertical Slice Architecture
- **API Gateway**: YARP (Yet Another Reverse Proxy)
- **Authentication**: JWT Bearer tokens
- **Real-time**: SignalR

### Frontend
- **Framework**: Angular 18
- **Styling**: Tailwind CSS + DaisyUI
- **State Management**: Angular Signals
- **Real-time Client**: @microsoft/signalr

### Databases
- **SQL Server**: Users, Orders, Shipping, Notifications services
- **MongoDB**: Inventory, Tracking services

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **Package Management**: Helm Charts
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)

## Microservices

| Service | Port | Database | Description |
|---------|------|----------|-------------|
| API Gateway | 5000 | - | Routes requests to microservices |
| Users API | 5001 | SQL Server | Authentication & user management |
| Orders API | 5002 | SQL Server | Order management with SignalR |
| Inventory API | 5003 | MongoDB | Product & stock management |
| Shipping API | 5004 | SQL Server | Shipment & route management |
| Tracking API | 5005 | MongoDB | Real-time tracking with SignalR |
| Notifications API | 5006 | SQL Server | Multi-channel notifications with SignalR |

## Getting Started

### Prerequisites
- .NET 9 SDK
- Node.js 20+
- Docker & Docker Compose
- SQL Server 2022
- MongoDB 7.0

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/DanLogistics.git
cd DanLogistics
```

2. **Start infrastructure services**
```bash
cd infrastructure/docker
docker-compose up -d sqlserver mongodb elasticsearch kibana
```

3. **Run backend services**
```bash
dotnet build
# Run each service in separate terminals
dotnet run --project src/ApiGateway
dotnet run --project src/Services/Users/Users.API
dotnet run --project src/Services/Orders/Orders.API
dotnet run --project src/Services/Inventory/Inventory.API
dotnet run --project src/Services/Shipping/Shipping.API
dotnet run --project src/Services/Tracking/Tracking.API
dotnet run --project src/Services/Notifications/Notifications.API
```

4. **Run frontend**
```bash
cd frontend/dan-logistics-web
npm install
npm start
```

5. **Access the application**
- Frontend: http://localhost:4200
- API Gateway: http://localhost:5000
- Swagger UIs: http://localhost:500X/swagger (where X is service port)
- Kibana: http://localhost:5601

### Docker Compose (Full Stack)

```bash
cd infrastructure/docker
docker-compose up --build
```

### Kubernetes Deployment

```bash
# Create namespace
kubectl apply -f infrastructure/kubernetes/namespace.yaml

# Apply configurations
kubectl apply -f infrastructure/kubernetes/configmap.yaml
kubectl apply -f infrastructure/kubernetes/secrets.yaml

# Deploy services
kubectl apply -f infrastructure/kubernetes/services/

# Apply ingress
kubectl apply -f infrastructure/kubernetes/ingress.yaml
```

### Helm Deployment

```bash
cd infrastructure/helm
helm install danlogistics ./danlogistics -n danlogistics --create-namespace
```

## Project Structure

```
DanLogistics/
├── src/
│   ├── ApiGateway/                 # YARP API Gateway
│   ├── Services/
│   │   ├── Orders/                 # Orders microservice
│   │   │   ├── Orders.API/         # API layer (vertical slices)
│   │   │   ├── Orders.Application/ # Application layer
│   │   │   ├── Orders.Domain/      # Domain entities
│   │   │   └── Orders.Infrastructure/
│   │   ├── Inventory/              # Inventory microservice (MongoDB)
│   │   ├── Shipping/               # Shipping microservice
│   │   ├── Tracking/               # Tracking microservice (MongoDB + SignalR)
│   │   ├── Notifications/          # Notifications microservice (SignalR)
│   │   └── Users/                  # Users/Auth microservice
│   └── Shared/
│       ├── Shared.Contracts/       # Shared DTOs, events, interfaces
│       └── Shared.Common/          # Common utilities, exceptions
├── frontend/
│   └── dan-logistics-web/          # Angular 18 application
├── infrastructure/
│   ├── docker/                     # Dockerfiles & docker-compose
│   ├── kubernetes/                 # K8s manifests
│   ├── helm/                       # Helm charts
│   └── elk/                        # ELK Stack configuration
└── tests/                          # Integration & unit tests
```

## API Endpoints

### Users Service
- `POST /api/register` - Register new user
- `POST /api/login` - Authenticate user
- `GET /api/profile` - Get user profile

### Orders Service
- `GET /api/orders` - List orders (paginated)
- `GET /api/orders/{id}` - Get order details
- `POST /api/orders` - Create order
- `PUT /api/orders/{id}/status` - Update order status

### Inventory Service
- `GET /api/products` - List products
- `POST /api/products` - Create product
- `PUT /api/stock/{productId}/{warehouseId}` - Update stock
- `GET /api/warehouses` - List warehouses

### Shipping Service
- `GET /api/shipments` - List shipments
- `POST /api/shipments` - Create shipment
- `GET /api/shipments/tracking/{trackingNumber}` - Get by tracking

### Tracking Service
- `GET /api/tracking/{trackingNumber}` - Get tracking history
- `POST /api/tracking/update` - Add tracking update

### Notifications Service
- `GET /api/notifications` - Get notifications
- `POST /api/notifications` - Send notification
- `POST /api/notifications/{id}/read` - Mark as read

## Real-time Features

### SignalR Hubs
- **OrdersHub** (`/ordersHub`) - Order status updates
- **TrackingHub** (`/trackingHub`) - Real-time tracking
- **NotificationsHub** (`/notificationsHub`) - Push notifications

## License

MIT License - See LICENSE file for details.

