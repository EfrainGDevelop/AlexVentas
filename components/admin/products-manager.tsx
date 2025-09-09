"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, Search, Gem, Upload, X } from "lucide-react"

// Mock categories data
const categories = [
  { id: 1, name: "Diamantes", color: "#3B82F6" },
  { id: 2, name: "Skins de Armas", color: "#10B981" },
  { id: 3, name: "Personajes", color: "#F59E0B" },
  { id: 4, name: "Ofertas Especiales", color: "#EF4444" },
]

// Mock products data with category
const products = [
  {
    id: 1,
    name: "100 Diamantes",
    price: 15,
    originalPrice: 20,
    diamonds: 100,
    bonus: 0,
    status: "active",
    sales: 245,
    categoryId: 1,
    categoryName: "Diamantes",
    images: ["/free-fire-diamonds-package-100.png"],
  },
  {
    id: 2,
    name: "310 Diamantes",
    price: 45,
    originalPrice: 60,
    diamonds: 310,
    bonus: 31,
    status: "active",
    sales: 189,
    categoryId: 1,
    categoryName: "Diamantes",
    images: ["/free-fire-diamonds-package-310.png"],
  },
  {
    id: 3,
    name: "520 Diamantes",
    price: 75,
    originalPrice: 100,
    diamonds: 520,
    bonus: 52,
    status: "active",
    sales: 156,
    categoryId: 1,
    categoryName: "Diamantes",
    images: ["/free-fire-diamonds-package-520.png"],
  },
  {
    id: 4,
    name: "1060 Diamantes",
    price: 150,
    originalPrice: 200,
    diamonds: 1060,
    bonus: 106,
    status: "active",
    sales: 98,
    categoryId: 1,
    categoryName: "Diamantes",
    images: ["/free-fire-diamonds-package-1060.png"],
  },
  {
    id: 5,
    name: "2180 Diamantes",
    price: 300,
    originalPrice: 400,
    diamonds: 2180,
    bonus: 218,
    status: "active",
    sales: 67,
    categoryId: 1,
    categoryName: "Diamantes",
    images: ["/free-fire-diamonds-package-2180.png"],
  },
  {
    id: 6,
    name: "5600 Diamantes",
    price: 750,
    originalPrice: 1000,
    diamonds: 5600,
    bonus: 560,
    status: "inactive",
    sales: 23,
    categoryId: 1,
    categoryName: "Diamantes",
    images: ["/free-fire-diamonds-package-5600.png"],
  },
]

export function ProductsManager() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    originalPrice: "",
    diamonds: "",
    bonus: "",
    categoryId: "",
    images: [] as string[],
  })

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      // In a real app, you would upload these to a server/cloud storage
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file))
      setNewProduct((prev) => ({
        ...prev,
        images: [...prev.images, ...newImages],
      }))
    }
  }

  const removeImage = (index: number) => {
    setNewProduct((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleCreateProduct = () => {
    console.log("Creating product:", newProduct)
    setIsAddDialogOpen(false)
    setNewProduct({
      name: "",
      description: "",
      price: "",
      originalPrice: "",
      diamonds: "",
      bonus: "",
      categoryId: "",
      images: [],
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Gestión de Productos</h2>
          <p className="text-muted-foreground">Administra el catálogo de paquetes de diamantes</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Agregar Producto
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Agregar Nuevo Producto</DialogTitle>
              <DialogDescription>Crea un nuevo producto para la tienda.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">
                  Categoría
                </Label>
                <select
                  id="category"
                  className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  value={newProduct.categoryId}
                  onChange={(e) => setNewProduct({ ...newProduct, categoryId: e.target.value })}
                >
                  <option value="">Seleccionar categoría</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Nombre
                </Label>
                <Input
                  id="name"
                  placeholder="ej: 100 Diamantes"
                  className="col-span-3"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Descripción
                </Label>
                <Textarea
                  id="description"
                  placeholder="Descripción del producto"
                  className="col-span-3"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="diamonds" className="text-right">
                  Diamantes
                </Label>
                <Input
                  id="diamonds"
                  type="number"
                  placeholder="100"
                  className="col-span-3"
                  value={newProduct.diamonds}
                  onChange={(e) => setNewProduct({ ...newProduct, diamonds: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">
                  Precio
                </Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="15"
                  className="col-span-3"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="originalPrice" className="text-right">
                  Precio Original
                </Label>
                <Input
                  id="originalPrice"
                  type="number"
                  placeholder="20"
                  className="col-span-3"
                  value={newProduct.originalPrice}
                  onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="bonus" className="text-right">
                  Bonus
                </Label>
                <Input
                  id="bonus"
                  type="number"
                  placeholder="0"
                  className="col-span-3"
                  value={newProduct.bonus}
                  onChange={(e) => setNewProduct({ ...newProduct, bonus: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="images" className="text-right pt-2">
                  Imágenes
                </Label>
                <div className="col-span-3 space-y-4">
                  <div className="flex items-center gap-2">
                    <Input
                      id="images"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="flex-1"
                    />
                    <Button type="button" variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Subir
                    </Button>
                  </div>

                  {/* Image preview */}
                  {newProduct.images.length > 0 && (
                    <div className="grid grid-cols-3 gap-2">
                      {newProduct.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-20 object-cover rounded-md border"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleCreateProduct}>
                Crear Producto
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Buscar Productos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre de producto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Productos ({filteredProducts.length})</CardTitle>
          <CardDescription>Lista completa de productos disponibles</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Diamantes</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Ventas</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => {
                const category = categories.find((c) => c.id === product.categoryId)
                return (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          {product.images && product.images.length > 0 ? (
                            <img
                              src={product.images[0] || "/placeholder.svg"}
                              alt={product.name}
                              className="h-10 w-10 rounded-lg object-cover"
                            />
                          ) : (
                            <Gem className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{product.name}</div>
                          {product.bonus > 0 && (
                            <div className="text-sm text-muted-foreground">+{product.bonus} bonus</div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {category && (
                        <Badge
                          variant="outline"
                          style={{
                            borderColor: category.color,
                            color: category.color,
                          }}
                        >
                          {product.categoryName}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">${product.price}</span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Gem className="h-4 w-4 text-primary" />
                        <span>{product.diamonds.toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={product.status === "active" ? "default" : "secondary"}>
                        {product.status === "active" ? "Activo" : "Inactivo"}
                      </Badge>
                    </TableCell>
                    <TableCell>{product.sales} ventas</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
