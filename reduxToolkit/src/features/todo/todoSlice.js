import {createSlice, nanoid} from '@reduxjs/toolkit';

const initialState = {
    todos: [{id: 1, title: 'Learn Redux Toolkit', completed: false}],
};

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            // state gives access to the current state
            // action gives access to the payload means data sent to the reducer
            const todo = {
                id: nanoid(),
                text : action.payload,
                completed: false
            }
            state.todos.push(todo);
        },
        toggleTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload);
        },
        updateTodo: (state, action) => {
            const {id, text} = action.payload;
            const todo = state.todos.find(todo => todo.id === id);
            if (todo) {
                todo.text = text;
            }
        }
    }
});

export const {addTodo, toggleTodo, removeTodo, updateTodo} = todoSlice.actions;

export default todoSlice.reducer;