import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import T from '../components/T';
import { event } from '../analytics';

export default function NotFound() {
  useEffect(() => { event(`404${location.pathname}`); }, []);
  return (
    <div className="wrap page">
      <section>
        <div className="sec-head">
          <div className="eyebrow">404</div>
          <h1><T en="This page doesn’t exist" zh="这个页面不存在" /></h1>
        </div>
        <p className="links"><Link to="/"><T en="Back to the home page" zh="回到主页" /> →</Link></p>
      </section>
    </div>
  );
}
