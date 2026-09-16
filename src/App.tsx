import './App.css'
import { Button } from './components/ui/Button/Button';
import { Input } from './components/ui/Input/Input';
import { Select } from './components/ui/Select/Select';
import { Textarea } from './components/ui/Textarea/Textarea';
import { Checkbox } from './components/ui/Checkbox/Checkbox';
import { Badge } from './components/ui/Badge/Badge';
import { Card } from './components/ui/Card/Card';
import { ConfirmDialog } from './components/ui/ConfirmDialog/ConfirmDialog';
import { useState } from 'react';
import { Drawer } from './components/ui/Drawer/Drawer';
function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);



  return (<main className="app">
  <button onClick={() => setIsDialogOpen(true)}>
    Відкрити діалог
  </button>
  <ConfirmDialog
    open={isDialogOpen}
    title="test"
    description="testText"
    onConfirm={() => {
      setIsDialogOpen(false);
      console.log('accepted');
    }}
    onClose={() => setIsDialogOpen(false)}
  />
  <button onClick={() => setIsDrawerOpen(true)}>
    Відкрити drawer
  </button>
  <Drawer
    open={isDrawerOpen}
    title="test"
    onClose={() => setIsDrawerOpen(false)}
  >
    <p>Вміст діалогу</p>
  </Drawer>
  <Card className="project-card">
    <h2>Acme Website</h2>
  </Card>
  <h1>NOVA UI components</h1>
  <section className="app__card">
  <div className="app__buttons">
  <Button variant='primary' onClick={() => alert('Натиснуто!')}>
    + New Project
  </Button>
  <Button variant='secondary' onClick={() => alert('Натиснуто!')}>
    Cancel
  </Button>
  <Button variant='ghost' onClick={() => alert('Натиснуто!')}>
    Edit
  </Button>
  <Button variant='danger' onClick={() => alert('Натиснуто!')}>
    Delete
  </Button>
  </div>
  <div className="app__form">
  <Input
    id="project-title-default"
    label="Назва проєкту"
    placeholder="Введи назву"
  />
  <Input
    id="project-title-error"
    label="Назва проєкту"
    error="Вкажи назву проєкту"
  />
  <Input
    id="project-title-disabled"
    label="Назва проєкту"
    disabled
  />
  <Select
  id="project-status"
  name="status"
  label="Статус проєкту"
  defaultValue="Planning"
>
  <option value="Planning">Планування</option>
  <option value="In Progress">У роботі</option>
  <option value="Review">Перевірка</option>
  <option value="Completed">Завершено</option>
</Select>
    <Textarea id="notes" label="Нотатки" rows={5} />

<Textarea
  id="description"
  label="Опис проєкту"
  placeholder="Цілі та деталі проєкту"
  rows={4}
  resize='none'
/>
<Checkbox id="task-1" label="Завершити дизайн" />

<Checkbox
  id="task-2"
  label="Підготувати макет"
  defaultChecked
/>

<Checkbox
  id="task-3"
  label="Недоступна задача"
  disabled
/><br></br>
<Badge status="In Progress" />
<Badge status="Overdue" />
<Badge status="Planning" />
<Badge status="Completed" />
<Badge status="Review" />
<Badge status="Due soon" />
</div>

  </section>
</main>
  
);
}

export default App
