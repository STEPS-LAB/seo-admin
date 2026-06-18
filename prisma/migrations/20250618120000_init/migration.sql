-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "description" TEXT NOT NULL,
    "images" TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "seo_metadata" (
    "id" TEXT NOT NULL,
    "product_id" TEXT,
    "page_key" TEXT,
    "meta_title" TEXT,
    "meta_description" TEXT,
    "keywords" TEXT[],
    "canonical_url" TEXT,
    "focus_keyword" TEXT,
    "robots" JSONB NOT NULL DEFAULT '{"noindex": false, "nofollow": false, "noarchive": false}',
    "open_graph" JSONB NOT NULL DEFAULT '{"title": "", "description": "", "imageUrl": ""}',
    "json_ld_schemas" JSONB NOT NULL DEFAULT '[]',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "seo_metadata_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "redirects" (
    "id" TEXT NOT NULL,
    "source_url" TEXT NOT NULL,
    "target_url" TEXT NOT NULL,
    "permanent" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "redirects_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "products_slug_key" ON "products"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "seo_metadata_product_id_key" ON "seo_metadata"("product_id");

-- CreateIndex
CREATE UNIQUE INDEX "seo_metadata_page_key_key" ON "seo_metadata"("page_key");

-- CreateIndex
CREATE UNIQUE INDEX "redirects_source_url_key" ON "redirects"("source_url");

-- AddForeignKey
ALTER TABLE "seo_metadata" ADD CONSTRAINT "seo_metadata_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
