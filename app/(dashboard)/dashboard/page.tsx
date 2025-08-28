"use client";

import MotionDiv from "@/components/motion/motion-div";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  ShoppingCart,
  AlertTriangle,
  DollarSign,
  PlusCircle,
  Truck,
  ScanLine,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

/** -------------------------------------------
 *  Lightweight inline SVG Line/Area Chart
 *  (No heavy chart libs, SSR-safe, responsive)
 *  ------------------------------------------ */
function MiniTrend({
  data,
  className,
  stroke = "#2563EB", // primary
  fill = "rgba(37,99,235,0.12)",
}: {
  data: number[];
  className?: string;
  stroke?: string;
  fill?: string;
}) {
  if (!data.length) return null;

  const width = 320;
  const height = 88;
  const padding = 8;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const norm = (v: number) =>
    height - padding - ((v - min) / (max - min || 1)) * (height - padding * 2);

  const step = (width - padding * 2) / (data.length - 1);
  const points = data.map((v, i) => [padding + i * step, norm(v)] as const);
  const path = points.map((p, i) => (i === 0 ? `M ${p[0]},${p[1]}` : `L ${p[0]},${p[1]}`)).join(" ");

  const areaPath =
    `${path} L ${padding + (data.length - 1) * step},${height - padding}` +
    ` L ${padding},${height - padding} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} role="img" aria-label="Sales overview">
      <path d={areaPath} fill={fill} />
      <path d={path} stroke={stroke} strokeWidth="2" fill="none" />
    </svg>
  );
}

export default function DashboardPage() {
  /** ---- Mock data (replace with API/DB later) ---- */
  const stats = [
    { title: "Total Products", value: "1,245", icon: Package, color: "text-primary" },
    { title: "Sales Today", value: "324", icon: ShoppingCart, color: "text-green-600" },
    { title: "Low Stock", value: "18", icon: AlertTriangle, color: "text-orange-500" },
    { title: "Revenue", value: "₨84,200", icon: DollarSign, color: "text-blue-600" },
  ];

  const recentSales = [
    { id: "ORD-1001", product: "Sooper Biscuits", qty: 3, amount: "₨150" },
    { id: "ORD-1002", product: "Tapal Tea", qty: 1, amount: "₨480" },
    { id: "ORD-1003", product: "Surf Excel", qty: 2, amount: "₨760" },
    { id: "ORD-1004", product: "Coca Cola 1.5L", qty: 6, amount: "₨1,200" },
  ];

  const lowStock = [
    { sku: "BIS-SOOPER", name: "Sooper Biscuits", left: 4, threshold: 6 },
    { sku: "TEA-TAPAL", name: "Tapal Tea Danedar 190g", left: 3, threshold: 5 },
    { sku: "SUG-1KG", name: "Sugar 1kg", left: 6, threshold: 10 },
    { sku: "COC-1_5L", name: "Coca Cola 1.5L", left: 5, threshold: 8 },
  ];

  const topProducts = [
    { name: "Sooper Biscuits", qty: 43 },
    { name: "Tapal Tea Danedar", qty: 28 },
    { name: "Surf Excel 1kg", qty: 22 },
    { name: "Coca Cola 1.5L", qty: 19 },
  ];

  // Weekly sales trend (Mon → Sun)
  const salesTrend = [12_500, 14_100, 15_800, 13_400, 18_700, 22_300, 20_200];

  /** ---------------- UI ---------------- */
  return (
    <MotionDiv className="space-y-8">
      {/* Heading + Quick actions */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Umair <span aria-hidden>👋</span></h1>
          <p className="text-muted-foreground mt-2">Here’s an overview of your store today.</p>
        </div>

        {/* Quick actions */}
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/inventory/new">
            <Button className="gap-2" aria-label="Add product">
              <PlusCircle className="h-4 w-4" /> Add Product
            </Button>
          </Link>
          <Link href="/dashboard/sales/new">
            <Button variant="outline" className="gap-2" aria-label="New sale">
              <ScanLine className="h-4 w-4" /> New Sale
            </Button>
          </Link>
          <Link href="/dashboard/purchases/new">
            <Button variant="outline" className="gap-2" aria-label="Add stock">
              <Truck className="h-4 w-4" /> Restock
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <MotionDiv key={i}>
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </MotionDiv>
        ))}
      </div>

      {/* Sales Overview + Top Products */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sales Overview */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sales Overview</CardTitle>
            <Badge variant="secondary" className="gap-1">
              Week <ArrowUpRight className="h-3.5 w-3.5" />
            </Badge>
          </CardHeader>
          <CardContent>
            <MiniTrend data={salesTrend} className="w-full h-[96px]" />
            <div className="mt-3 grid grid-cols-3 text-sm text-muted-foreground">
              <div>
                Mon–Thu
                <div className="text-foreground font-semibold">₨55,800</div>
              </div>
              <div>
                Fri–Sun
                <div className="text-foreground font-semibold">₨61,200</div>
              </div>
              <div>
                This Week
                <div className="text-foreground font-semibold">₨117,000</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Top Products (This Week)</CardTitle>
            <Link href="/dashboard/reports" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
              View reports <ChevronRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-muted text-xs font-semibold">{i + 1}</div>
                  <div className="text-sm">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-muted-foreground">Sold</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">{p.qty}</div>
                  <div className="text-xs text-muted-foreground">units</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Sales + Restock Needed */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Sales */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
          </CardHeader>
          <CardContent className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentSales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium text-primary">{sale.id}</TableCell>
                    <TableCell>{sale.product}</TableCell>
                    <TableCell>{sale.qty}</TableCell>
                    <TableCell className="text-right">{sale.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Restock Needed */}
        <Card className="col-span-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Restock Needed</CardTitle>
            <Badge variant="destructive" className="font-medium">Action Required</Badge>
          </CardHeader>
          <CardContent className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="hidden sm:table-cell">SKU</TableHead>
                  <TableHead>Left</TableHead>
                  <TableHead>Threshold</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lowStock.map((i) => {
                  const urgent = i.left <= Math.max(1, Math.floor(i.threshold / 2));
                  return (
                    <TableRow key={i.sku}>
                      <TableCell className="font-medium">{i.name}</TableCell>
                      <TableCell className="hidden sm:table-cell text-muted-foreground">{i.sku}</TableCell>
                      <TableCell>{i.left}</TableCell>
                      <TableCell>{i.threshold}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={urgent ? "destructive" : "secondary"}>
                          {urgent ? "Urgent" : "Low"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/dashboard/purchases/new">
                <Button className="gap-2" aria-label="Create purchase order">
                  <Truck className="h-4 w-4" /> Create Purchase
                </Button>
              </Link>
              <Link href="/dashboard/inventory">
                <Button variant="outline" className="gap-2" aria-label="View inventory">
                  <Package className="h-4 w-4" /> View Inventory
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </MotionDiv>
  );
}
