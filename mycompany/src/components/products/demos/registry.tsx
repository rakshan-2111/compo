'use client';

import dynamic from 'next/dynamic';
import type { ProductSlug } from '@/data/products';
import { DemoPlayer } from '@/components/products/demo-player';

interface ProductDemoContainerProps {
  slug: ProductSlug;
  productName: string;
  compact?: boolean;
}

const DemoFallback = ({ compact }: { compact?: boolean }) => (
  <div
    className={`flex items-center justify-center border border-rule bg-obsidian text-xs uppercase tracking-[0.2em] text-ivory-muted ${
      compact ? 'h-[320px]' : 'h-[480px]'
    }`}
  >
    Loading interactive preview
  </div>
);

const demoLoaders: Record<
  ProductSlug,
  React.ComponentType<{ productName: string; compact?: boolean }>
> = {
  'erp-system': dynamic(
    () =>
      import('@/components/products/demos/erp-scenes').then((mod) => {
        return function ErpDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return <DemoPlayer scenes={mod.erpScenes} productName={productName} compact={compact} />;
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
  'attendance-tracking': dynamic(
    () =>
      import('@/components/products/demos/attendance-scenes').then((mod) => {
        return function AttendanceDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return (
            <DemoPlayer
              scenes={mod.attendanceScenes}
              productName={productName}
              compact={compact}
            />
          );
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
  'work-management': dynamic(
    () =>
      import('@/components/products/demos/work-scenes').then((mod) => {
        return function WorkDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return <DemoPlayer scenes={mod.workScenes} productName={productName} compact={compact} />;
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
  'service-amc-management': dynamic(
    () =>
      import('@/components/products/demos/service-amc-scenes').then((mod) => {
        return function ServiceAmcDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return (
            <DemoPlayer
              scenes={mod.serviceAmcScenes}
              productName={productName}
              compact={compact}
            />
          );
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
  'visitor-access-management': dynamic(
    () =>
      import('@/components/products/demos/visitor-scenes').then((mod) => {
        return function VisitorDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return (
            <DemoPlayer scenes={mod.visitorScenes} productName={productName} compact={compact} />
          );
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
  'cctv-security-monitoring': dynamic(
    () =>
      import('@/components/products/demos/cctv-scenes').then((mod) => {
        return function CctvDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return <DemoPlayer scenes={mod.cctvScenes} productName={productName} compact={compact} />;
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
  'inventory-billing': dynamic(
    () =>
      import('@/components/products/demos/inventory-billing-scenes').then((mod) => {
        return function InventoryDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return (
            <DemoPlayer
              scenes={mod.inventoryBillingScenes}
              productName={productName}
              compact={compact}
            />
          );
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
  'customer-portal-crm': dynamic(
    () =>
      import('@/components/products/demos/crm-scenes').then((mod) => {
        return function CrmDemo({
          productName,
          compact,
        }: {
          productName: string;
          compact?: boolean;
        }) {
          return <DemoPlayer scenes={mod.crmScenes} productName={productName} compact={compact} />;
        };
      }),
    { ssr: false, loading: () => <DemoFallback /> }
  ),
};

export function ProductDemoContainer({
  slug,
  productName,
  compact = false,
}: ProductDemoContainerProps) {
  const Component = demoLoaders[slug];
  return <Component productName={productName} compact={compact} />;
}
