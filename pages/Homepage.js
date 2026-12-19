exports.Homepage=
    class Homepage {
        constructor(page) {
            this.page = page;
            this.ProductLink = "(//div[@id='tbodyid'])[1]//div//div//div//h4//a";
            this.CartButton = "//a[normalize-space()='Add to cart']";
            this.cart = "#cartur";
        }

        async AddProductToCart(ProductName) {
            const Products = await this.page.$$(this.ProductLink);
            for (const product of Products) {
                if (ProductName === await product.textContent()) {
                    await product.click();
                    break;
                }
            }
             this.page.on("dialog", async dialog => {
                if (dialog.message().includes("added")) {
                    await dialog.accept();
                }
            })
            await this.page.locator(this.CartButton).click();
        }

        async GoToCart() {
            await this.page.locator(this.cart).click();
        }
    }