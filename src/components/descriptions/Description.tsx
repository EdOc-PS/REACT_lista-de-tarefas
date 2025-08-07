import Title from "../common/Title";
import ContainerDetail from "./ContainerDetail";
import { useSearchParams, useNavigate } from "react-router-dom";

const Description: React.FC = () => {
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  const navigation = useNavigate();

  return (
    <div className="w-screen h-screen flex flex-col items-center p-10">
      <button onClick={() => navigation(-1)} className="absolute left-6 top-6">
        <i className="fi fi-tr-arrow-circle-left"></i>
      </button>
      <Title>Detalhes</Title>
      <div className="w-[600px] space-y-8">
        <ContainerDetail title={title} description={description} />
      </div>
    </div>
  );
};

export default Description;
