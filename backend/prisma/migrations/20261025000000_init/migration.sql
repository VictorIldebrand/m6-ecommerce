CREATE TABLE "products" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" DECIMAL(65,2) NOT NULL,
    "stock" INTEGER NOT NULL,
    CONSTRAINT "products_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "products_price_nonnegative" CHECK ("price" >= 0),
    CONSTRAINT "products_stock_nonnegative" CHECK ("stock" >= 0),
    CONSTRAINT "products_name_nonempty" CHECK (length(trim("name")) > 0),
    CONSTRAINT "products_description_nonempty" CHECK (length(trim("description")) > 0)
);
