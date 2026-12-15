import ProjectCards from '../components/ProjectCards';
import T from '../components/T';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../projects';

export default function Projects() {
  return (
    <div className="wrap page">
      <section>
        <div className="sec-head">
          <div className="eyebrow"><T en="Projects" zh="产品项目" /></div>
          <h1><T en="Product case studies" zh="产品设计与评测" /></h1>
        </div>
        <ProjectCards works={PROJECTS} />
        <div className="links more">
          <Link to="/games"><T en="Games" zh="游戏作品" /> →</Link>
        </div>
      </section>
    </div>
  );
}
