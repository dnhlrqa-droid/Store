
import Product from "../components/Product";
import CategoryNavbar from "../components/CategoryNavbar";




export default function HomeProdects() {

 

    
    return (
        <main>
            <CategoryNavbar />

            {/* =============== */}
            <div className='container mx-auto px-4 py-8 text-center'>
                <h1 className='text-3xl font-bold text-gray-800'>مرحبًا بك في متجرنا الإلكتروني!</h1>
                <p className='mt-4 text-gray-600'>استمتع بتجربة تسوق فريدة وسلسة مع أفضل المنتجات والعروض الحصرية.</p>
            </div>
            {/* =============== */}
            <Product  />
        </main>
    )
}