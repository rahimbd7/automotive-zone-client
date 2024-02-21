
import { useParams } from 'react-router-dom';

const CategoryDetails = () => {
    const {name} = useParams();
    console.log(name)
    return (
        <div>
          {name}
        </div>
    );
};

export default CategoryDetails;