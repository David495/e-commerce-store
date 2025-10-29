export async function fetchProductsData() {
    try {
        const [products, inventory, images] = await Promise.all([
            fetch("/data/products.json").then((res) => (res.json())),
            fetch("/data/inventory.json").then((res) => (res.json())),
            fetch("/data/product-images.json").then((res) => (res.json()))
        ]);
        return [products, inventory, images];
    } catch (error) {
        console.error("Error fetching product data:", error);
        return null;
    }
}

export const combineProductsData = (products, inventory, images) => {
    return products.map((product => {
        // Get inventory Items
        const productInventory = inventory.filter(item => item.product_id === product.product_id);
        const productImages = images.filter(image => image.product_id === product.product_id);
        return {
            ...product,
            inventory: productInventory,
            images: productImages,
        }
    }));
}