import { useState } from 'react';
import { Plus, Trash2, ChevronRight, ChevronDown } from 'lucide-react';
import { TodoList, Task, SubTask } from './types/todo';

function App() {
  const [lists, setLists] = useState<TodoList[]>([]);
  const [newListTitle, setNewListTitle] = useState('');
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set());

  const addList = () => {
    if (newListTitle.trim()) {
      const newList: TodoList = {
        id: Date.now().toString(),
        title: newListTitle,
        tasks: [],
      };
      setLists([...lists, newList]);
      setNewListTitle('');
    }
  };

  const deleteList = (listId: string) => {
    setLists(lists.filter(list => list.id !== listId));
  };

  const addTask = (listId: string, taskText: string) => {
    if (taskText.trim()) {
      setLists(lists.map(list => {
        if (list.id === listId) {
          const newTask: Task = {
            id: Date.now().toString(),
            text: taskText,
            completed: false,
            subTasks: [],
          };
          return { ...list, tasks: [...list.tasks, newTask] };
        }
        return list;
      }));
    }
  };

  const deleteTask = (listId: string, taskId: string) => {
    setLists(lists.map(list => {
      if (list.id === listId) {
        return { ...list, tasks: list.tasks.filter(task => task.id !== taskId) };
      }
      return list;
    }));
  };

  const toggleTask = (listId: string, taskId: string) => {
    setLists(lists.map(list => {
      if (list.id === listId) {
        return {
          ...list,
          tasks: list.tasks.map(task =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
          ),
        };
      }
      return list;
    }));
  };

  const addSubTask = (listId: string, taskId: string, subTaskText: string) => {
    if (subTaskText.trim()) {
      setLists(lists.map(list => {
        if (list.id === listId) {
          return {
            ...list,
            tasks: list.tasks.map(task => {
              if (task.id === taskId) {
                const newSubTask: SubTask = {
                  id: Date.now().toString(),
                  text: subTaskText,
                  completed: false,
                };
                return { ...task, subTasks: [...task.subTasks, newSubTask] };
              }
              return task;
            }),
          };
        }
        return list;
      }));
    }
  };

  const deleteSubTask = (listId: string, taskId: string, subTaskId: string) => {
    setLists(lists.map(list => {
      if (list.id === listId) {
        return {
          ...list,
          tasks: list.tasks.map(task => {
            if (task.id === taskId) {
              return {
                ...task,
                subTasks: task.subTasks.filter(subTask => subTask.id !== subTaskId),
              };
            }
            return task;
          }),
        };
      }
      return list;
    }));
  };

  const toggleSubTask = (listId: string, taskId: string, subTaskId: string) => {
    setLists(lists.map(list => {
      if (list.id === listId) {
        return {
          ...list,
          tasks: list.tasks.map(task => {
            if (task.id === taskId) {
              return {
                ...task,
                subTasks: task.subTasks.map(subTask =>
                  subTask.id === subTaskId
                    ? { ...subTask, completed: !subTask.completed }
                    : subTask
                ),
              };
            }
            return task;
          }),
        };
      }
      return list;
    }));
  };

  const toggleTaskExpansion = (taskId: string) => {
    const newExpanded = new Set(expandedTasks);
    if (newExpanded.has(taskId)) {
      newExpanded.delete(taskId);
    } else {
      newExpanded.add(taskId);
    }
    setExpandedTasks(newExpanded);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-4xl font-light text-neutral-800 mb-2">Tasks</h1>
          <p className="text-neutral-500">Organize your work efficiently</p>
        </div>

        <div className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={newListTitle}
              onChange={(e) => setNewListTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addList()}
              placeholder="Create a new list..."
              className="flex-1 px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent"
            />
            <button
              onClick={addList}
              className="px-6 py-3 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors flex items-center gap-2"
            >
              <Plus size={20} />
              Add List
            </button>
          </div>
        </div>

        {lists.length === 0 ? (
          <div className="text-center py-16 text-neutral-400">
            <p className="text-lg">No lists yet. Create your first list to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lists.map(list => (
              <ListCard
                key={list.id}
                list={list}
                onDeleteList={deleteList}
                onAddTask={addTask}
                onDeleteTask={deleteTask}
                onToggleTask={toggleTask}
                onAddSubTask={addSubTask}
                onDeleteSubTask={deleteSubTask}
                onToggleSubTask={toggleSubTask}
                expandedTasks={expandedTasks}
                onToggleTaskExpansion={toggleTaskExpansion}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ListCardProps {
  list: TodoList;
  onDeleteList: (listId: string) => void;
  onAddTask: (listId: string, taskText: string) => void;
  onDeleteTask: (listId: string, taskId: string) => void;
  onToggleTask: (listId: string, taskId: string) => void;
  onAddSubTask: (listId: string, taskId: string, subTaskText: string) => void;
  onDeleteSubTask: (listId: string, taskId: string, subTaskId: string) => void;
  onToggleSubTask: (listId: string, taskId: string, subTaskId: string) => void;
  expandedTasks: Set<string>;
  onToggleTaskExpansion: (taskId: string) => void;
}

function ListCard({
  list,
  onDeleteList,
  onAddTask,
  onDeleteTask,
  onToggleTask,
  onAddSubTask,
  onDeleteSubTask,
  onToggleSubTask,
  expandedTasks,
  onToggleTaskExpansion,
}: ListCardProps) {
  const [newTaskText, setNewTaskText] = useState('');
  const [addingSubTaskTo, setAddingSubTaskTo] = useState<string | null>(null);
  const [newSubTaskText, setNewSubTaskText] = useState('');

  const handleAddTask = () => {
    onAddTask(list.id, newTaskText);
    setNewTaskText('');
  };

  const handleAddSubTask = (taskId: string) => {
    onAddSubTask(list.id, taskId, newSubTaskText);
    setNewSubTaskText('');
    setAddingSubTaskTo(null);
  };

  const completedCount = list.tasks.filter(t => t.completed).length;
  const totalCount = list.tasks.length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 flex flex-col">
      <div className="p-6 border-b border-neutral-100">
        <div className="flex items-start justify-between mb-2">
          <h2 className="text-xl font-medium text-neutral-800">{list.title}</h2>
          <button
            onClick={() => onDeleteList(list.id)}
            className="text-neutral-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
        <p className="text-sm text-neutral-500">
          {completedCount} of {totalCount} completed
        </p>
      </div>

      <div className="flex-1 p-6 space-y-3 max-h-96 overflow-y-auto">
        {list.tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            listId={list.id}
            onDeleteTask={onDeleteTask}
            onToggleTask={onToggleTask}
            onAddSubTask={onAddSubTask}
            onDeleteSubTask={onDeleteSubTask}
            onToggleSubTask={onToggleSubTask}
            expanded={expandedTasks.has(task.id)}
            onToggleExpansion={onToggleTaskExpansion}
            addingSubTaskTo={addingSubTaskTo}
            setAddingSubTaskTo={setAddingSubTaskTo}
            newSubTaskText={newSubTaskText}
            setNewSubTaskText={setNewSubTaskText}
            handleAddSubTask={handleAddSubTask}
          />
        ))}
      </div>

      <div className="p-4 border-t border-neutral-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            placeholder="Add a task..."
            className="flex-1 px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent"
          />
          <button
            onClick={handleAddTask}
            className="p-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

interface TaskItemProps {
  task: Task;
  listId: string;
  onDeleteTask: (listId: string, taskId: string) => void;
  onToggleTask: (listId: string, taskId: string) => void;
  onAddSubTask: (listId: string, taskId: string, subTaskText: string) => void;
  onDeleteSubTask: (listId: string, taskId: string, subTaskId: string) => void;
  onToggleSubTask: (listId: string, taskId: string, subTaskId: string) => void;
  expanded: boolean;
  onToggleExpansion: (taskId: string) => void;
  addingSubTaskTo: string | null;
  setAddingSubTaskTo: (taskId: string | null) => void;
  newSubTaskText: string;
  setNewSubTaskText: (text: string) => void;
  handleAddSubTask: (taskId: string) => void;
}

function TaskItem({
  task,
  listId,
  onDeleteTask,
  onToggleTask,
  onDeleteSubTask,
  onToggleSubTask,
  expanded,
  onToggleExpansion,
  addingSubTaskTo,
  setAddingSubTaskTo,
  newSubTaskText,
  setNewSubTaskText,
  handleAddSubTask,
}: TaskItemProps) {
  const hasSubTasks = task.subTasks.length > 0;

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-2 group">
        {hasSubTasks && (
          <button
            onClick={() => onToggleExpansion(task.id)}
            className="mt-0.5 text-neutral-400 hover:text-neutral-600"
          >
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
        )}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(listId, task.id)}
          className="mt-1 w-4 h-4 rounded border-neutral-300 text-neutral-800 focus:ring-neutral-400"
        />
        <span
          className={`flex-1 text-sm ${
            task.completed ? 'line-through text-neutral-400' : 'text-neutral-700'
          }`}
        >
          {task.text}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setAddingSubTaskTo(addingSubTaskTo === task.id ? null : task.id)}
            className="text-neutral-400 hover:text-neutral-600 text-xs px-2 py-1"
          >
            +sub
          </button>
          <button
            onClick={() => onDeleteTask(listId, task.id)}
            className="text-neutral-400 hover:text-red-500"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {addingSubTaskTo === task.id && (
        <div className="ml-6 flex gap-2">
          <input
            type="text"
            value={newSubTaskText}
            onChange={(e) => setNewSubTaskText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddSubTask(task.id)}
            placeholder="Add sub-task..."
            className="flex-1 px-2 py-1 text-xs border border-neutral-200 rounded focus:outline-none focus:ring-1 focus:ring-neutral-400"
            autoFocus
          />
          <button
            onClick={() => handleAddSubTask(task.id)}
            className="px-2 py-1 text-xs bg-neutral-800 text-white rounded hover:bg-neutral-700"
          >
            Add
          </button>
        </div>
      )}

      {expanded && hasSubTasks && (
        <div className="ml-6 space-y-2">
          {task.subTasks.map(subTask => (
            <div key={subTask.id} className="flex items-start gap-2 group">
              <input
                type="checkbox"
                checked={subTask.completed}
                onChange={() => onToggleSubTask(listId, task.id, subTask.id)}
                className="mt-0.5 w-3.5 h-3.5 rounded border-neutral-300 text-neutral-800 focus:ring-neutral-400"
              />
              <span
                className={`flex-1 text-xs ${
                  subTask.completed ? 'line-through text-neutral-400' : 'text-neutral-600'
                }`}
              >
                {subTask.text}
              </span>
              <button
                onClick={() => onDeleteSubTask(listId, task.id, subTask.id)}
                className="text-neutral-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
