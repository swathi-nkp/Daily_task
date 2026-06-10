import LoginForm from './component/login'
import ProductPriceCalculator from './component/productPrice'
import StudentGradeSystem from './component/Gratecard'
import BonusCard from './component/BonusCard'
import Todo from './component/Todo'

const App = () => {
  return (
    <div>
      <LoginForm/>
    <ProductPriceCalculator/>
    <StudentGradeSystem/>
    <BonusCard/>
    <Todo/>
    </div>
  )
}

export default App
