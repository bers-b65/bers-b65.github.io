
import SkillsContent from "../views/SkillsContent";
import ProjectsContent from "../views/ProjectsContent";
import ContactsContent from "../views/ContactsContent";

function Content() {
    return(
    <div className="w-[75%]">
        <SkillsContent />
        <ProjectsContent />
        <ContactsContent />
    </div>
    );
}

export default Content;