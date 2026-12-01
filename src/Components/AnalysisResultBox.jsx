import ReactMarkdown from "react-markdown";

function AnalysisResultBox({ analysis }) {
    if (typeof analysis !== "string" || !analysis.trim()) {
        return null;
    }

    return (
        <div className="analysis-markdown">
            <ReactMarkdown skipHtml>
                {analysis}
            </ReactMarkdown>
        </div>
    );
}

export default AnalysisResultBox;