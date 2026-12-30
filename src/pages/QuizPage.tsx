import { useEffect, useMemo, useState } from 'react'
import { QUIZ_ROUNDS } from '../data/quiz'
import { useAppState } from '../context/AppState'

export function QuizPage() {
  const { state, updateQuiz, resetQuiz, setBirthdayName } = useAppState()
  const quiz = state.quiz
  const round = QUIZ_ROUNDS[quiz.roundIndex]
  const question = round?.questions[quiz.questionIndex]
  const [secondsLeft, setSecondsLeft] = useState(question?.seconds ?? 40)
  const [running, setRunning] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const ranked = useMemo(
    () => [...quiz.teams].sort((a, b) => b.score - a.score),
    [quiz.teams],
  )
  const winner = ranked[0]
  const isBirthdayRound = round?.id === 'birthday'
  const birthdayTeam = quiz.teams.find((team) => team.id === quiz.birthdayTeamId)
  const currentAnswer = question
    ? (quiz.answers[question.id] ?? question.answer)
    : ''

  useEffect(() => {
    setSecondsLeft(question?.seconds ?? 40)
    setRunning(false)
    setShowHint(false)
  }, [question?.id, question?.seconds])

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer)
          setRunning(false)
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  function startQuiz() {
    updateQuiz({ started: true, finished: false, roundIndex: 0, questionIndex: 0, revealed: false, awarded: false })
  }

  function award(teamId: string, points: number) {
    updateQuiz((prev) => ({
      ...prev,
      awarded: true,
      teams: prev.teams.map((team) => (team.id === teamId ? { ...team, score: team.score + points } : team)),
    }))
  }

  function changeScore(teamId: string, delta: number) {
    updateQuiz((prev) => ({
      ...prev,
      teams: prev.teams.map((team) =>
        team.id === teamId ? { ...team, score: Math.max(0, team.score + delta) } : team,
      ),
    }))
  }

  function nextQuestion() {
    if (!round) return
    const lastQuestion = quiz.questionIndex >= round.questions.length - 1
    const lastRound = quiz.roundIndex >= QUIZ_ROUNDS.length - 1
    if (lastQuestion && lastRound) {
      updateQuiz({ finished: true, revealed: false })
      return
    }
    if (lastQuestion) {
      updateQuiz({
        roundIndex: quiz.roundIndex + 1,
        questionIndex: 0,
        revealed: false,
        awarded: false,
      })
      return
    }
    updateQuiz({
      questionIndex: quiz.questionIndex + 1,
      revealed: false,
      awarded: false,
    })
  }

  if (!quiz.started) {
    return (
      <main className="page">
        <div className="page-head">
          <h1>Большой квиз «20 лет в эфире»</h1>
          <p className="lead">60–75 минут, 3 команды по 4 человека, 6 раундов. Ведущие проводят игру прямо с этого экрана.</p>
        </div>
        <div className="grid">
          <section className="panel">
            <h3>Команды</h3>
            {quiz.teams.map((team) => (
              <label key={team.id} style={{ display: 'block', marginBottom: 10 }}>
                Название
                <input
                  value={team.name}
                  onChange={(event) =>
                    updateQuiz((prev) => ({
                      ...prev,
                      teams: prev.teams.map((item) =>
                        item.id === team.id ? { ...item, name: event.target.value } : item,
                      ),
                    }))
                  }
                />
              </label>
            ))}
          </section>
          <section className="panel">
            <h3>Именинница</h3>
            <label>
              Как к ней обращаться на экране
              <input value={state.birthdayName} onChange={(event) => setBirthdayName(event.target.value)} />
            </label>
            <label style={{ display: 'block', marginTop: 12 }}>
              Её команда
              <select
                value={quiz.birthdayTeamId}
                onChange={(event) => updateQuiz({ birthdayTeamId: event.target.value })}
              >
                {quiz.teams.map((team) => (
                  <option key={team.id} value={team.id}>{team.name}</option>
                ))}
              </select>
            </label>
            <p className="muted">В раунде про именинницу её команда один раз может взять дополнительную попытку. Это небольшое преимущество, без прямых подсказок.</p>
          </section>
        </div>

        <section className="panel" style={{ marginTop: 16 }}>
          <h3>Ответы на вопросы об имениннице</h3>
          <p className="muted">Заполните заранее. Пока поле пустое, ведущий увидит напоминание открыть ответ только после обсуждения.</p>
          {QUIZ_ROUNDS.find((item) => item.id === 'birthday')?.questions.map((item) => (
            <label key={item.id} style={{ display: 'block', marginTop: 10 }}>
              {item.prompt}
              <input
                value={quiz.answers[item.id] ?? ''}
                placeholder="Правильный ответ"
                onChange={(event) =>
                  updateQuiz((prev) => ({
                    ...prev,
                    answers: { ...prev.answers, [item.id]: event.target.value },
                  }))
                }
              />
            </label>
          ))}
        </section>

        <div className="row" style={{ marginTop: 18 }}>
          <button className="btn" onClick={startQuiz}>Начать квиз</button>
          <button className="ghost-btn" onClick={resetQuiz}>Сбросить прогресс квиза</button>
        </div>
      </main>
    )
  }

  if (quiz.finished) {
    return (
      <main className="page">
        <div className="question-box">
          <div className="eyebrow">Финал квиза</div>
          <h1>Победитель: {winner?.name}</h1>
          <p className="lead">Итоговый рейтинг можно поправить вручную, если при подсчёте была ошибка.</p>
          <table className="score-table">
            <thead><tr><th>Место</th><th>Команда</th><th>Баллы</th><th></th></tr></thead>
            <tbody>
              {ranked.map((team, index) => (
                <tr key={team.id}>
                  <td>{index + 1}</td>
                  <td>{team.name}</td>
                  <td>{team.score}</td>
                  <td className="row">
                    <button className="ghost-btn" onClick={() => changeScore(team.id, -1)}>-1</button>
                    <button className="ghost-btn" onClick={() => changeScore(team.id, 1)}>+1</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row" style={{ marginTop: 16 }}>
            <button className="btn" onClick={resetQuiz}>Новая игра</button>
          </div>
        </div>
      </main>
    )
  }

  if (!round || !question) return null

  return (
    <main className="page quiz-stage">
      <div className="spread">
        <div>
          <div className="eyebrow">Раунд {quiz.roundIndex + 1} из {QUIZ_ROUNDS.length}</div>
          <h1>{round.title}</h1>
          <p className="lead">{round.description}</p>
        </div>
        <div className={`timer ${secondsLeft <= 10 ? 'low' : ''}`}>{secondsLeft}s</div>
      </div>

      <section className="question-box">
        <div className="tag">Вопрос {quiz.questionIndex + 1} из {round.questions.length} · {question.points} балл.</div>
        <h2>{question.prompt}</h2>
        {question.hostNote && <p className="muted">{question.hostNote}</p>}
        {showHint && <p className="callout">Подсказка ведущему: {question.hint}</p>}
        {quiz.revealed && (
          <div className="answer-reveal">
            Ответ: {currentAnswer || 'Ответ ещё не внесён. Откройте подготовку квиза и заполните его заранее.'}
          </div>
        )}
      </section>

      <div className="row no-print">
        <button className="btn" onClick={() => setRunning(true)} disabled={running || secondsLeft === 0}>Старт таймера</button>
        <button className="ghost-btn" onClick={() => setRunning(false)}>Пауза</button>
        <button className="ghost-btn" onClick={() => { setRunning(false); setSecondsLeft(question.seconds) }}>Сброс таймера</button>
        <button className="ghost-btn" onClick={() => setShowHint(true)}>Подсказка ведущему</button>
        <button className="btn ok" onClick={() => updateQuiz({ revealed: true })} disabled={quiz.revealed}>Открыть ответ</button>
      </div>

      {isBirthdayRound && (
        <div className="callout">
          Команда {birthdayTeam?.name} может один раз получить дополнительную попытку в этом раунде.
          <div className="row" style={{ marginTop: 10 }}>
            <button
              className="ghost-btn"
              disabled={quiz.birthdayBonusUsed}
              onClick={() => updateQuiz({ birthdayBonusUsed: true })}
            >
              {quiz.birthdayBonusUsed ? 'Дополнительная попытка уже использована' : 'Дать дополнительную попытку'}
            </button>
          </div>
        </div>
      )}

      <section className="panel">
        <h3>Начислить баллы</h3>
        <div className="grid">
          {quiz.teams.map((team) => (
            <article className="card" key={team.id}>
              <h3>{team.name}</h3>
              <p className="muted">Сейчас {team.score}</p>
              <div className="row">
                <button className="btn" disabled={!quiz.revealed} onClick={() => award(team.id, question.points)}>
                  +{question.points}
                </button>
                <button className="ghost-btn" onClick={() => changeScore(team.id, -1)}>-1</button>
                <button className="ghost-btn" onClick={() => changeScore(team.id, 1)}>+1</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>Текущий рейтинг</h3>
        <table className="score-table">
          <tbody>
            {ranked.map((team, index) => (
              <tr key={team.id}>
                <td>{index + 1}</td>
                <td>{team.name}{team.id === quiz.birthdayTeamId ? ` · команда ${state.birthdayName}` : ''}</td>
                <td>{team.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="row">
        <button className="btn secondary" onClick={nextQuestion}>
          {quiz.questionIndex >= round.questions.length - 1
            ? quiz.roundIndex >= QUIZ_ROUNDS.length - 1
              ? 'Показать победителя'
              : 'Следующий раунд'
            : 'Следующий вопрос'}
        </button>
        <button className="ghost-btn" onClick={resetQuiz}>Завершить и сбросить</button>
      </div>
    </main>
  )
}
