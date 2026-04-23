import React, { useEffect, useState } from "react";
import { checkHeading, replaceHeadingStarts } from "../helper";

const Answers = ({ ans, theme }) => {
  const [heading, setHeading] = useState(false);
  const [answer, setAnswer] = useState(ans);

  useEffect(() => {
    if (checkHeading(ans)) {
      setHeading(true);
      setAnswer(replaceHeadingStarts(ans));
    }
  }, [ans]);

  return (
    <div className="group">
      {heading ? (
        <div className="pt-3 pb-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-5 bg-linear-to-b from-blue-500 to-purple-600 rounded-full"></div>
            <span className="text-lg font-semibold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {answer}
            </span>
          </div>
        </div>
      ) : (
        <div className={`ps-6 py-1 ${
          theme === 'dark' ? 'text-slate-300 hover:text-slate-100' : 'text-slate-600 hover:text-slate-900'
        } transition-colors duration-200 relative`}>
          <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
          <span className="text-md leading-relaxed">{answer}</span>
        </div>
      )}
    </div>
  );
};

export default Answers;