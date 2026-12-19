exports.Cartpage=
    class Cartpage{

    constructor(page) {
        this.page=page;
        this.noofproducts="//tbody//tr//td[2]";
    }

async CheckProduct(ProductName)
{
    const CorrectProduct=await this.page.$$(this.noofproducts);
    for(const productInCart of CorrectProduct)
    {
        console.log(await productInCart.textContent())
        if(ProductName===await productInCart.textContent())
    {
        return true;
        break;
    }
    }
    return false;
    }
}