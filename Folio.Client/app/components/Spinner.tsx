type SpinnerProps = {
    message: string
}


const Spinner = (props: SpinnerProps) => {
  return (
    <div className="flex flex-row w-full h-full justify-center items-center align-around">
        <span className="loading loading-spinner loading-xl mr-5 bg-gray-500"></span>
        <h1 className="text-xl md:text-3xl text-gray-500">{props.message}</h1>
    </div>
  )
}

export default Spinner
