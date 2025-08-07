interface TitleProps {
  children: string;
}

const Title: React.FC<TitleProps> = ({ children }) => {
  return (
    <>
      <h1 className="text-5xl text-black-200 font-bold text-center mb-10">
        {children}
      </h1>
    </>
  );
};

export default Title;
