import './App.css';
const toggleCheckbox = document.getElementById('toggle-dark-mode');

toggleCheckbox.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
});

function App() {
  return (
    <div>

    </div>
  );
}

export default App;
