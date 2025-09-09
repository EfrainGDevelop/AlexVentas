"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  Eye,
  Plus,
  Target,
  Award,
  Clock,
} from "lucide-react"
import { SalesChart } from "@/components/admin/charts/sales-chart"
import { ProductsChart } from "@/components/admin/charts/products-chart"
import { UsersChart } from "@/components/admin/charts/users-chart"
import { RevenueChart } from "@/components/admin/charts/revenue-chart"

// Mock data
const stats = [
  {
    title: "Ventas Totales",
    value: "$12,450",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Usuarios Activos",
    value: "2,350",
    change: "+15.3%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Productos",
    value: "24",
    change: "+2",
    trend: "up",
    icon: Package,
  },
  {
    title: "Pedidos Pendientes",
    value: "45",
    change: "-5.2%",
    trend: "down",
    icon: ShoppingCart,
  },
]

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Juan Pérez",
    product: "1060 Diamantes",
    amount: "$150",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "ORD-002",
    customer: "María García",
    product: "520 Diamantes",
    amount: "$75",
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "ORD-003",
    customer: "Carlos López",
    product: "2180 Diamantes",
    amount: "$300",
    status: "completed",
    date: "2024-01-14",
  },
  {
    id: "ORD-004",
    customer: "Ana Martínez",
    product: "310 Diamantes",
    amount: "$45",
    status: "processing",
    date: "2024-01-14",
  },
]

const performanceMetrics = [
  {
    title: "Conversión",
    value: "3.2%",
    change: "+0.5%",
    trend: "up",
    target: "5%",
    progress: 64,
  },
  {
    title: "Ticket Promedio",
    value: "$127",
    change: "+$12",
    trend: "up",
    target: "$150",
    progress: 85,
  },
  {
    title: "Tiempo de Entrega",
    value: "2.3 min",
    change: "-0.7 min",
    trend: "up",
    target: "< 5 min",
    progress: 92,
  },
  {
    title: "Satisfacción",
    value: "4.8/5",
    change: "+0.2",
    trend: "up",
    target: "4.5/5",
    progress: 96,
  },
]

const topProducts = [
  {
    name: "1060 Diamantes",
    sales: 245,
    revenue: 36750,
    growth: 15.3,
  },
  {
    name: "520 Diamantes",
    sales: 189,
    revenue: 14175,
    growth: 8.7,
  },
  {
    name: "2180 Diamantes",
    sales: 156,
    revenue: 46800,
    growth: 22.1,
  },
  {
    name: "310 Diamantes",
    sales: 134,
    revenue: 6030,
    growth: -2.4,
  },
]

export function AdminOverview() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {stat.trend === "up" ? (
                    <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
                  <span className="ml-1">desde el mes pasado</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Comprehensive Analytics Tabs */}
      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="analytics">Analíticas</TabsTrigger>
          <TabsTrigger value="performance">Rendimiento</TabsTrigger>
          <TabsTrigger value="products">Productos</TabsTrigger>
          <TabsTrigger value="orders">Pedidos</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ventas por Mes</CardTitle>
                <CardDescription>Evolución de las ventas en los últimos 6 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <SalesChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ingresos por Categoría</CardTitle>
                <CardDescription>Distribución de ingresos por tipo de paquete</CardDescription>
              </CardHeader>
              <CardContent>
                <RevenueChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Usuarios Nuevos</CardTitle>
                <CardDescription>Registro de usuarios en las últimas semanas</CardDescription>
              </CardHeader>
              <CardContent>
                <UsersChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Productos Más Vendidos</CardTitle>
                <CardDescription>Ranking de productos por ventas</CardDescription>
              </CardHeader>
              <CardContent>
                <ProductsChart />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceMetrics.map((metric) => (
              <Card key={metric.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-2xl font-bold text-foreground">{metric.value}</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    {metric.trend === "up" ? (
                      <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                    ) : (
                      <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                    )}
                    <span className={metric.trend === "up" ? "text-green-500" : "text-red-500"}>{metric.change}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Meta: {metric.target}</span>
                      <span>{metric.progress}%</span>
                    </div>
                    <Progress value={metric.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Performance Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="mr-2 h-5 w-5 text-primary" />
                  Logros del Mes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-green-800">Meta de Ventas Superada</p>
                    <p className="text-sm text-green-600">120% de la meta mensual alcanzada</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+20%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-blue-800">Nuevos Usuarios</p>
                    <p className="text-sm text-blue-600">Record de registros este mes</p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">+350</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-medium text-orange-800">Tiempo de Respuesta</p>
                    <p className="text-sm text-orange-600">Mejor tiempo promedio del año</p>
                  </div>
                  <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">2.3min</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="mr-2 h-5 w-5 text-primary" />
                  Actividad Reciente
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Nuevo pedido procesado</p>
                      <p className="text-xs text-muted-foreground">hace 2 minutos</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Usuario registrado</p>
                      <p className="text-xs text-muted-foreground">hace 5 minutos</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-orange-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Producto actualizado</p>
                      <p className="text-xs text-muted-foreground">hace 12 minutos</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Reporte generado</p>
                      <p className="text-xs text-muted-foreground">hace 18 minutos</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle>Productos Más Vendidos</CardTitle>
              <CardDescription>Análisis detallado de rendimiento por producto</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.sales} ventas</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">${product.revenue.toLocaleString()}</p>
                      <div className="flex items-center text-sm">
                        {product.growth > 0 ? (
                          <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                        ) : (
                          <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                        )}
                        <span className={product.growth > 0 ? "text-green-500" : "text-red-500"}>
                          {product.growth > 0 ? "+" : ""}
                          {product.growth}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Pedidos Recientes</CardTitle>
                  <CardDescription>Los últimos pedidos realizados en la plataforma</CardDescription>
                </div>
                <Button size="sm">
                  <Eye className="mr-2 h-4 w-4" />
                  Ver Todos
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-foreground">{order.id}</span>
                        <Badge
                          variant={
                            order.status === "completed"
                              ? "default"
                              : order.status === "pending"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {order.status === "completed"
                            ? "Completado"
                            : order.status === "pending"
                              ? "Pendiente"
                              : "Procesando"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.product}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">{order.amount}</p>
                      <p className="text-sm text-muted-foreground">{order.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Gestión de Productos</CardTitle>
            <CardDescription>Administra el catálogo de diamantes</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Agregar Producto
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Pedidos Pendientes</CardTitle>
            <CardDescription>Revisa y procesa pedidos</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Ver Pedidos
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Usuarios</CardTitle>
            <CardDescription>Gestiona cuentas de usuario</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              <Users className="mr-2 h-4 w-4" />
              Ver Usuarios
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
