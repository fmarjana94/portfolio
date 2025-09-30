import WebsiteImg1 from '../assets/mehandi-website.jpg';
import WebsiteImg2 from '../assets/fakeprofile-website.jpg';

export default function projects(){
    return <section id='Projects' className="flex flex-col py-20 px-5 justify-center bg-primary text-white">
        <div className="w-1/2">
            <div className="flex justify-center">
                <h1 className='text-4xl border-b-4 border-blue-950 mb-5 w-[120px] font-bold'>Project</h1>
            </div>
        </div>
        <div className="w-full">
            <div className='flex flex-col md:flex-row px-10 gap-20'>
                <div className='relative'>
                    <img className='h-[200px]' src={WebsiteImg1}/>
                    <div className='absolute left-0 right-0 bottom-0 top-0 bg-secondary opacity-0 duration-500 hover:opacity-100'>
                        <p className='text-center px-10 py-10'>A Ecommerce Website. Built with MERN Stack.</p>
                    </div>
                </div>
                <div className='relative'>
                    <img className='h-[200px]' src={WebsiteImg2}/>
                    <div className='absolute left-0 right-0 bottom-0 top-0 bg-secondary opacity-0 duration-500 hover:opacity-100'>
                        <p className='text-center px-10 py-10'>Fake Profile Detection Website. Bulit with python.</p>
                    </div>
                </div>
                
            </div>
        </div>
    </section>
}