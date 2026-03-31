import fs from 'fs';
import path from 'path';

const frontendDir = path.join(process.cwd(), '.antigravity', 'frontend');
const outputFile = path.join(process.cwd(), 'lib', 'challenge-data.ts');

const topics = fs.readdirSync(frontendDir).filter(dir => {
  const stat = fs.statSync(path.join(frontendDir, dir));
  return stat.isDirectory();
});

const challenges = [];
let globalId = 1;

topics.forEach(topic => {
  const readmePath = path.join(frontendDir, topic, 'README.md');
  if (fs.existsSync(readmePath)) {
    const content = fs.readFileSync(readmePath, 'utf8');
    
    // Extract questions starting with "### number. Question?"
    // And content until the next "### " or "##"
    
    const lines = content.split('\n');
    let currentQuestion = null;
    let currentBrief = [];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.match(/^###\s+\d+\./)) {
            // Save previous question
            if (currentQuestion) {
                challenges.push({
                    id: `${topic}-${globalId++}`,
                    title: currentQuestion,
                    type: 'Code Review', // fallback type to fit ChallengeType
                    difficulty: 'Medium',
                    tags: [topic],
                    brief: currentBrief.join('\n').trim(),
                    starter_code: {},
                    solution_code: {},
                    hints: []
                });
            }
            
            const titleMatch = line.match(/^###\s+\d+\.\s+(.*)/);
            currentQuestion = titleMatch ? titleMatch[1] : line.replace(/^###\s+/, '');
            currentBrief = [];
        } else if (line.match(/^##\s+/) && currentQuestion) {
            // End of questions section usually
            challenges.push({
                id: `${topic}-${globalId++}`,
                title: currentQuestion,
                type: 'Code Review',
                difficulty: 'Medium',
                tags: [topic],
                brief: currentBrief.join('\n').trim(),
                starter_code: {},
                solution_code: {},
                hints: []
            });
            currentQuestion = null;
            currentBrief = [];
        } else if (currentQuestion) {
            currentBrief.push(line);
        }
    }
    
    if (currentQuestion) {
        challenges.push({
            id: `${topic}-${globalId++}`,
            title: currentQuestion,
            type: 'Code Review',
            difficulty: 'Medium',
            tags: [topic],
            brief: currentBrief.join('\n').trim(),
            starter_code: {},
            solution_code: {},
            hints: []
        });
    }
  }
});

const tsContent = `import { Challenge } from '../types';

export const CONTENT_CHALLENGES: Challenge[] = ${JSON.stringify(challenges, null, 2)};
`;

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, tsContent);
console.log(`Extracted ${challenges.length} challenges to lib/challenge-data.ts`);
