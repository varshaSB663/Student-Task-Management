import TaskItem from "./TaskItem";
export default function TaskList(props){
 return <div>{props.tasks.map(t=><TaskItem key={t.id} task={t} {...props} />)}</div>;
}
