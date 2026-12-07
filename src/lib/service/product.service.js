import indexedDBConnection from "../../lib/config/indexedDB"

const getProducts = async () => {
    const data = (await indexedDBConnection()).getAll('products')
    return data
}

const addProduct = async (product) => {
    return (await indexedDBConnection()).add('products', product)
}

const editProduct = async (product) => {
    return (await indexedDBConnection()).put('products', product)
}

const deleteProduct = async (id) => {
    return (await indexedDBConnection()).delete('products', id)
}

export default {
    getProducts,
    addProduct,
    editProduct,
    deleteProduct
}