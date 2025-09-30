import AboutImg from '../assets/AboutImg.jpg';

export default function About (){
    const config = {
        line1:'Hi, My name is Fathima Marjana. I am a Frontend developer.I built beautiful website with React.js and tailwindCSS',
        line2:'I am proficient Frontend skills like React.js,HTML,CSS,TailwindCSS.'
    }
    
    return <section id='about' className='flex flex-col md:flex-row bg-secondary px-5 gap-10'>
        <div className='md:w-1/2'>
            <img src={AboutImg}/>
        </div>
        <div className='md:w-1/2 flex justify-center' >
            <div className='flex flex-col justify-center text-white'>
                <h1 className='text-4xl border-b-4 border-blue-600 mb-5 w-[170px] font-bold'>About me</h1>
                <p className='pb-5'>{config.line1}</p>
                <p className='pb-5'>{config.line2}</p>
            </div>
            
        </div>
    
    </section>
}