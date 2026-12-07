import { Route, Routes } from 'react-router-dom';
import NotFoundPage from '../pages/notFound.page';
import HomePage from '../pages/home.page';
import SnippetEditorPage from '../pages/snippetEditor.page';
import SnippetPage from '../pages/snippet.page';
import MainLayout from '../components/layout/main.layout';

export default function App() {
    return (<Routes>
        <Route element={<MainLayout />}>
            <Route index path='/' element={<HomePage />} />

            <Route
                path='/snippets/new'
                element={<SnippetEditorPage />} />

            <Route
                path='/snippets/:id/edit'
                element={<SnippetEditorPage />} />

            <Route
                path='/snippets/:id'
                element={<SnippetPage />} />

            <Route
                path='*'
                element={<NotFoundPage />} />

        </Route>
    </Routes>)
}