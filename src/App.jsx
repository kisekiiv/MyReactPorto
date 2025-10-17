import DataImage, { listProyek } from './data'
import {listTools} from './data'

function App() {

  return (
    <>
      <div className="hero grid md:grid-cols-2 pt-10 items-center xl:gap-0 gap-6 grid-cols-1">
        <div className='animate__animated animate__fadeInUp animate__delay-2s'>
          <div className='flex items-center gap-3 mb-6 bg-zinc-600 w-fit p-4 rounded-2xl'>
            <img src="../src/assets/profile.jpg" alt="Logo" className='w-10 rounded-md' loading='lazy'/>
            <q>Kode yang indah, lahir dari ketekunan.😃</q>
          </div>
          <h1 className='text-5xl/tight font-bold mb-6'>Hi, Saya Ivanata</h1>
          <p className='text-base/loose mb-6 opacity-50'>Saya mempunyai ketertarikan dalam bidang Programming dan Designing, terutama pada pembuatan website dan aplikasi mobile
          , Pembuatan design seperti pamflet serta banner, Ketertarikan pada bidang ini sudah berlangsung lebih dari 4 tahun untuk
          semua bidang.</p>
          <div className='flex items-center sm:gap-4 gap-2'>
            <a href='#' className='bg-violet-700 p-4 rounded-2xl hover:bg-violet-600'>
              Download CV <i className="ri-download-line ri-lg"></i>
            </a>
            <a href='#proyek' className='bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600'>
              Lihat Proyek <i className="ri-arrow-right-line ri-lg"></i>
            </a>
          </div>
        </div>
        <img src="../src/assets/profile.jpg" alt="Hero Image" className='w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-3s rounded-lg' loading='lazy'/>
      </div>

      {/* TENTANG */}
      <div className='tentang mt-32 py-10' id='tentang'>
        <div className='xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg' data-aos="fade-up" data-aos-duration='1000' 
        data-aos-once='true'>
        <img src="../src/assets/profile.jpg" alt='image' className='w-12 rounded-md mb-10 sm:hidden' loading='lazy'/>
          <p className='txt-base/loose mb-10'>
            Hi, perkenalkan saya Fernanda Ivanata Laksono biasa dipanggil Ivan, seorang programmer dan designer untuk UI/UX Design maupun Product Digital,
            Saya percaya bahwa desain dan fungsionalitas berjalan beriringan untuk menciptakan pengalaman pengguna yang luar biasa.
            Sehingga setiap proyek saya kembangkan tidak hanya menarik secara visual tetapi juga intuitif dan mudah digunakan.
          </p>
          <div className='flex items-center justify-between'>
            <img src="../src/assets/profile.jpg" alt='image' className='w-12 rounded-md sm:block hidden' loading='lazy'/>
            <div className='flex items-center gap-6'>
              <div>
                <h1 className='text-4xl mb-1'>
                  45<span className='text-violet-500'>+</span>
                </h1>
                <p>Proyek Selesai</p>
              </div>
              <div>
                <h1 className='text-4xl mb-1'>
                  4<span className='text-violet-500'>+</span>
                </h1>
                <p>Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>
        <div className='tools mt-32'>
          <h1 className='text-4xl/snug font-bold mb-4' data-aos="fade-up" data-aos-duration='1000' data-aos-once='true'>Tools yang dipakai</h1>
          <p className='xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50' data-aos="fade-up" data-aos-duration='1000' 
          data-aos-delay='300' data-aos-once='true'>Berikut ini beberapa tools 
          yang biasa saya pakai untuk pembuatan website atau design</p>
          <div className='tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4'>

            {listTools.map((tool) => (
              <div className='group flex items-center gap-2 p-3 border border-zinc-600
               rounded-md hover:bg-zinc-800' key={tool.id} data-aos="fade-up" data-aos-duration='1000' data-aos-delay={tool.dad} data-aos-once='true'>
              <img src={tool.gambar} alt='Tools Image' className='w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900' loading='lazy'/>
              <div>
                <h4 className='font-bold'>{tool.nama}</h4>
                <p className='opacity-50'>{tool.ket}</p>
              </div>
            </div>
            ))}

            
          </div>
        </div>
      </div>
      {/* TENTANG */}
      {/* PROYEK */}
      <div className='proyek mt-32 py-10' id='proyek'>
      <h1 className='text-center text-4xl font-bold mb-2' data-aos="fade-up" data-aos-duration='1000' data-aos-once='true'>
        PROYEK
      </h1>
      <p className='text-base/loose text-center opacity-50'data-aos="fade-up" data-aos-duration='1000'>
        Berikut adalah beberapa proyek yang telah saya kerjakan.
      </p>
        <div className='proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4'>
          {listProyek.map((proyek) => (
            <div key={proyek.id} className=' p-4 bg-zinc-800 rounded-md' data-aos="fade-up" data-aos-duration='1000' data-aos-delay={proyek.dad}>
              <img src={proyek.gambar} alt='Proyek Image' loading='lazy'/>
              <div>
                <h1 className='txt2xl font-bold my-4'>
                  {proyek.nama}
                </h1>
                <p className='text-base/loose opacity-50 mb-4'>
                  {proyek.desk}
                </p>
                <div className='flex flex-wrap gap-2'>
                  {proyek.tools.map((tool, index) => (
                    <p className='px-3 py-1 border border-zinc-500 bg-zinc-500 rounded-md font-semibold' key={index}>{tool}</p>
                  ))}
                </div>
                <div className=' mt-8 text-center'>
                  <a href='#' className=' bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600'>Lihat website</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* PROYEK */}
      {/* KONTAK */}
      <div className='kontak mt-32 sm:p-10 p-0' id='kontak'>
        <h1 className=' text-4xl mb-2 font-bold text-center' data-aos="fade-up" data-aos-duration='1000' data-aos-once='true'>
          Kontak
        </h1>
        <p className=' text-base/loose text-center mb-10 opacity-50' data-aos="fade-up" data-aos-duration='1000' data-aos-delay='300'
        data-aos-once='true'>
          Mari terhubung dengan saya
        </p>
        <form action="https://formsubmit.co/ivanfernand1@gmail.com" method="POST" className=' bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md' autoComplete='off'
        data-aos="fade-up" data-aos-duration='1000' data-aos-delay='500' data-aos-once='true'>
          <div className=' flex flex-col gap-6'>
            <div className=' flex flex-col gap-2'>
            <label className=' font-semibold'>Nama Lengkap</label>
              <input name='nama' type='text' placeholder='Masukkan nama' className=' border bg-zinc-500 rounded-md p-2' required/>
            </div>
            <div className=' flex flex-col gap-2'>
            <label className=' font-semibold'>Email</label>
              <input name='email' type='email' placeholder='Masukkan email' className=' border bg-zinc-500 rounded-md p-2'  required/>
            </div>
            <div className=' flex flex-col gap-2'>
            <label htmlFor='pesan' className=' font-semibold'>Pesan</label>
              <textarea name='pesan' id='pesan' cols="45" rows="10" placeholder='Masukkan pesan' className=' border bg-zinc-500 rounded-md p-2' ></textarea>
            </div>
            <div className=' text-center'>
            <button type='submit' className=' bg-violet-700 p-3 rounded-lg w-full cursor-pointer border border-zinc-600 hover:bg-violet-600'>Kirim Pesan</button>
            </div>
          </div>
        </form>
      </div>
      {/* KONTAK */}
    </>
  )
}

export default App
