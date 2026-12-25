import { user_icon_url } from "../utils/constants"

const commentData = [
    {
        name: "Akshay",
        text: "Good !!",
        replies: [
            {
                name: "Akshay",
                text: "Good !!",
                replies: [
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                ]
            },
            {
                name: "Akshay",
                text: "Good !!",
                replies: [
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                ]
            },
            {
                name: "Akshay",
                text: "Good !!",
                replies: [
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                ]
            },
            {
                name: "Akshay",
                text: "Good !!",
                replies: [
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                ]
            }
        ]
    },
    {
        name: "Akshay",
        text: "Good !!",
        replies: [
            {
                name: "Akshay",
                text: "Good !!",
                replies: [
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                ]
            },
            {
                name: "Akshay",
                text: "Good !!",
                replies: [
                    {
                        name: "Akshay",
                        text: "Good !!",
                        replies: [

                        ]
                    },
                ]
            },
        ]
    },
]

const Comment = ({ comment }) => {
    return (
        <div className="flex px-2 py-1 mt-1 shadow-2xl items-center">
            <img className="w-14" src={user_icon_url} alt="" />
            <div className="text-sm">
                <p className="font-semibold">{comment.name}</p>
                <p>{comment.text}</p>
            </div>
        </div>
    )
}

const CommentList = ({ comments }) => {
    return (
        <div>
            {comments.map((c, index) => (
                <div key={index}>
                    <Comment comment={c} />
                    <div className="replies border border-l-black ml-7 pl-5">
                        {
                            c.replies && <CommentList comments={c.replies} />
                        }
                    </div>
                </div>
            ))}
        </div>
    )
}
const CommentCont = () => {
    return (
        <div className="p-5">
            <h2 className="font-bold">Comments:</h2>
            <CommentList comments={commentData} />
        </div>
    )
}
export default CommentCont