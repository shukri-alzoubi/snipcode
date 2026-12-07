import { useParams } from 'react-router-dom'

function SnippetEditorPage() {
    const { id } = useParams()
    const isEditing = Boolean(id)

    return (
        <div>
            <h1>
                {isEditing ? 'Edit snippet' : 'Create snippet'}
            </h1>

            <p>
                {isEditing
                    ? 'Update your existing snippet.'
                    : 'Add a new snippet to your collection.'}
            </p>
        </div>
    )
}

export default SnippetEditorPage;