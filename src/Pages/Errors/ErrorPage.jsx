import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="flex justify-center items-center h-screen ">
      <div className="text-center space-y-10">
              <h1 className="text-9xl">404!</h1>
              <p className="text-5xl">Sorry We could not find this page.</p>
              <p className="text-2xl">But do not be worried, you can find plenty of other things on our Homepage</p>
              <Link to="/"> <button className=" mt-5 btn bg-primary_bg text-white text-lg">Back to homepage</button> </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
