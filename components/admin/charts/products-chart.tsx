"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { product: "1060", sales: 245 },
  { product: "520", sales: 189 },
  { product: "2180", sales: 156 },
  { product: "310", sales: 134 },
  { product: "100", sales: 98 },
  { product: "5600", sales: 67 },
]

export function ProductsChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="horizontal">
        <XAxis type="number" axisLine={false} tickLine={false} />
        <YAxis dataKey="product" type="category" axisLine={false} tickLine={false} width={60} />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">Producto</span>
                      <span className="font-bold text-muted-foreground">{label} Diamantes</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">Ventas</span>
                      <span className="font-bold">{payload[0].value}</span>
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
