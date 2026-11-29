type TitleProps = {
    title: string
}


const Title = (props: TitleProps) => {
  return (
    <h1 className="text-lg md:text-xl text-gray-500 mt-1 mb-3">{props.title}</h1>
  )
}

export default Title
