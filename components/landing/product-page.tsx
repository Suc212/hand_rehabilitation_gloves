import { HeroSection } from "@/components/landing/hero-section"
import { TrustBadges } from "@/components/landing/trust-badges"
import { OrderProcess } from "@/components/landing/order-process"
import { ProblemSolution } from "@/components/landing/problem-solution"
import { Specifications } from "@/components/landing/specifications"
import { Benefits } from "@/components/landing/benefits"
import { CaregiverSupport } from "@/components/landing/caregiver-support"
import { ProductVideo } from "@/components/landing/product-video"
import { Reviews } from "@/components/landing/reviews"
import { DeliveryPayment } from "@/components/landing/delivery-payment"
import { FAQ } from "@/components/landing/faq"
import { OrderForm } from "@/components/landing/order-form"
import { OrderContactFields } from "@/components/landing/order-contact-fields"
import { StaticImage } from "@/components/landing/static-image"
import { buttonVariants } from "@/components/ui/button"
import { Footer } from "@/components/landing/footer"
import { products, type ProductId } from "@/lib/products"
import { Banknote, Package } from "lucide-react"
import { cn } from "@/lib/utils"

export function ProductLandingPage({ productId }: { productId: ProductId }) {
  return (
    <div className={cn("contents", productId === "rehab-helper-gloves" && "holiday-product-theme")}>
      <main id="main-content" className="product-page flex-1 bg-background text-foreground" tabIndex={-1}>
        <HeroSection productId={productId} />
        <TrustBadges />
        {productId === "rehab-helper-gloves" && (
          <section className="bg-primary/5 py-16 sm:py-24" aria-labelledby="affordable-recovery-heading">
            <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
              <h2 id="affordable-recovery-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
                The cheapest way to <span className="text-primary">stroke recovery</span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Therapy cost, emotional cost, transportation, and ongoing care can make the cost of stroke recovery add up quickly, the Rehab Helper Gloves offers the most affordable way to stroke recovery at home, making sure treatment continues even outside the hospital, the hands are conditioned everyday at the comfort of the home, this makes the recovery faster than all other stroke recovery options.
              </p>
            </div>
          </section>
        )}
        {productId === "rehab-helper-gloves" || productId === "stroke-recovery-gloves" ? <CaregiverSupport recoveryFocused={productId === "stroke-recovery-gloves"} /> : <><ProblemSolution /><Benefits /></>}
        <Reviews />
        <ProductVideo />
        <Specifications />
        <OrderProcess />
        <DeliveryPayment />
        <FAQ />
        <OrderForm
          productId={productId}
          product={{ name: products[productId].name, path: products[productId].path }}
          trustBadges={<>
            <div className="flex items-center gap-1.5 font-semibold text-primary">
              <Banknote className="h-4 w-4" />
              <span>Payment on Delivery in Accra &amp; Kumasi</span>
            </div>
          </>}
          submitIcon={<Package className="mr-2 h-5 w-5" />}
          contactFields={<OrderContactFields />}
          packageImage={<StaticImage
            src="/images/Img 10.avif"
            width={800}
            height={800}
            sizes="(min-width: 1024px) 320px, 1px"
            alt={`${products[productId].name} product package`}
            className="aspect-square w-full object-contain p-4"
          />}
          submitClassName={cn(buttonVariants({ size: "lg" }), "w-full min-h-14 h-auto whitespace-normal py-3 text-sm sm:text-base font-semibold")}
        />
      </main>
      <Footer productPath={products[productId].path} />
    </div>
  )
}
