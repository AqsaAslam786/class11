

export default function Companycard() {
  return (
    <div className="bg-purple-600 w-full h-96 gap-1 flex ">
    <div className=" w-1/2 flex flex-col gap-1">
    <div className=" h-1/3"><p className=" flex mt-2 ml-4 p-2 font-bold text-gray-800">Super Protach Ldt.</p></div>
    <div className=" h-1/3"><p className="flex items-center font-black content-center justify-center text-3xl text-white">Company Town Hall</p></div>
    <div className="bg-teal-900 h-1/3"><p className="flex items-center content-center justify-evenly text-white">Company Town Hall</p></div>
    </div>
    <div className="w-1/2 flex ">
        <img className=" border-8 border-amber-50 w-150 h-100 border-ro " src="https://media.istockphoto.com/id/537692968/photo/capturing-the-beauty-of-nature.jpg?s=612x612&w=0&k=20&c=V1HaryvwaOZfq80tAzeVPJST9iPoGnWb8ICmE-lmXJA=" alt="" />
    </div>
      </div>
   
  )
}

