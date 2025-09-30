export default function Contact (){

    const config = {
        email : ' sfathimamarjana@gmail.com',
        phone : ' +8903782488'
    }
    return <section id='Contact' className='flex flex-col bg-primary px-5 py-32 gap-10'>
        <div className='flex flex-col items-center' >
            
                <h1 className='text-4xl border-b-4 text-white border-blue-950 mb-5 w-[130px] font-bold'>Contact</h1>
                <p className='pb-5 text-white'> If you want to discuss more in detail, please contact me</p>
                <p className='py-2 text-white'><span className='font-bold text-white'>Email :</span>{config.email}</p>
                <p className='py-2 text-white'><span className='font-bold text-white'>Phone :</span>{config.phone}</p>
        </div>
    
    </section>
}