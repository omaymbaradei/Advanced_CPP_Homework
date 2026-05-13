import { useState } from 'react'


const Display = ({ counter }) => <h2>العداد الحالي: {counter}</h2>
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>


const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad
  if (total === 0) return <p>لم يتم جمع أي آراء بعد</p>
  const average = (good - bad) / total
  const positivePercent = (good / total) * 100
  return (
    <table>
      <tbody>
        <StatisticLine text="جيد" value={good} />
        <StatisticLine text="عادي" value={neutral} />
        <StatisticLine text="سيء" value={bad} />
        <StatisticLine text="المجموع" value={total} />
        <StatisticLine text="المعدل" value={average.toFixed(2)} />
        <StatisticLine text="النسبة الإيجابية" value={positivePercent.toFixed(1) + " %"} />
      </tbody>
    </table>
  )
}

const App = () => {
  
  const [counter, setCounter] = useState(0)

  
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  
  const anecdotes = [
    'إذا كان تنقيح الأخطاء هو عملية إزالة الأخطاء، فإن البرمجة هي عملية وضعها.',
    'أي أحمق يمكنه كتابة كود يفهمه الكمبيوتر. المبرمجون الجيدون يكتبون كوداً يفهمه البشر.',
    'التحسين المبكر هو أصل كل شر.',
    'أصعب جزء في البرمجة هو تسمية الأشياء.'
  ]
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0))

  const handleVote = () => {
    const newVotes = [...votes]
    newVotes[selected] += 1
    setVotes(newVotes)
  }

  
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')

  const addTodo = () => {
    if (newTodo.trim() === '') return
    setTodos(todos.concat({ id: Date.now(), text: newTodo, done: false }))
    setNewTodo('')
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>وظيفة البرمجة المتقدمة - أميمة</h1>

      { }
      <section style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
        <h2>1. تطبيق العداد</h2>
        <Display counter={counter} />
        <Button onClick={() => setCounter(counter + 1)} text="زيادة" />
        <Button onClick={() => setCounter(counter - 1)} text="نقصان" />
        <Button onClick={() => setCounter(0)} text="تصفير" />
      </section>

      { }
      <section style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
        <h2>2. تطبيق Unicafe</h2>
        <Button onClick={() => setGood(good + 1)} text="جيد" />
        <Button onClick={() => setNeutral(neutral + 1)} text="عادي" />
        <Button onClick={() => setBad(bad + 1)} text="سيء" />
        <Statistics good={good} neutral={neutral} bad={bad} />
      </section>

      { }
      <section style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
        <h2>3. تطبيق الحِكم</h2>
        <p>"{anecdotes[selected]}"</p>
        <p>الأصوات: {votes[selected]}</p>
        <button onClick={handleVote}>تصويت</button>
        <button onClick={() => setSelected(Math.floor(Math.random() * anecdotes.length))}>حكمة أخرى</button>
      </section>

      { }
      <section style={{ border: '1px solid #ccc', padding: '10px' }}>
        <h2>4. قائمة المهام (التحدي)</h2>
        <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} placeholder="أضف مهمة..." />
        <button onClick={addTodo}>إضافة</button>
        <ul>
          {todos.map(t => (
            <li key={t.id} style={{ textDecoration: t.done ? 'line-through' : 'none' }}>
              <span onClick={() => setTodos(todos.map(item => item.id === t.id ? {...item, done: !item.done} : item))}>
                {t.text}
              </span>
              <button onClick={() => setTodos(todos.filter(item => item.id !== t.id))}>حذف</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default App