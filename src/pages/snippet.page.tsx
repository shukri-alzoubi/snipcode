import { useParams } from 'react-router-dom'

function SnippetPage() {
    const { id } = useParams()

    return (
        <div>
            <h1>Snippet details</h1>
            <p>Snippet ID: {id}</p>
        </div>
    )
}

export default SnippetPage;