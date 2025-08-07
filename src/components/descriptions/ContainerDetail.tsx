interface ContainerDetailProps {
  title: string | null;
  description: string | null;
}

const ContainerDetail: React.FC<ContainerDetailProps> = ({ title, description }) => {
  return (
    <div className="container flex flex-col space-y-4 items-center">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default ContainerDetail;
