import React from "react";

const RoundResultModal = ({
  result,
  roundNumber,
  onClose,
  onNextRound,
  isRejected = false,
}) => {
  if (!result) return null;
  
  // Don't show modal at all for rejected teams
  if (isRejected) return null;

  const isQualified = result.qualified;
  const percentage = result.percentage || 0;
  const score = result.total_score || 0;
  const maxScore = result.max_score || 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 overflow-hidden">
        {/* Header */}
        <div
          className={`p-6 ${
            isRejected
              ? "bg-gradient-to-r from-red-500 to-red-600"
              : isQualified
              ? "bg-gradient-to-r from-green-500 to-blue-500"
              : "bg-gradient-to-r from-blue-500 to-purple-500"
          } text-white`}
        >
          <div className="flex items-center gap-4">
            <div className="text-6xl">
              {isRejected ? "❌" : isQualified ? "🎉" : "📊"}
            </div>
            <div>
              <h2 className="text-3xl font-bold">
                {isRejected
                  ? "Not Approved"
                  : isQualified
                  ? "Congratulations!"
                  : "Round Complete"}
              </h2>
              <p className="text-xl">Round {roundNumber} Results</p>
            </div>
          </div>
        </div>

        {/* Result Details */}
        <div className="p-6 space-y-6">
          {/* Score Card */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-gray-600 text-sm mb-1">Your Score</p>
                <p className="text-3xl font-bold text-blue-600">{score}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Maximum Score</p>
                <p className="text-3xl font-bold text-gray-700">{maxScore}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Percentage</p>
                <p className="text-3xl font-bold text-purple-600">
                  {percentage.toFixed(2)}%
                </p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Your Performance</span>
              <span className="text-sm font-semibold">
                {percentage.toFixed(2)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all duration-1000 ${
                  percentage >= 80
                    ? "bg-green-500"
                    : percentage >= 50
                    ? "bg-blue-500"
                    : "bg-orange-500"
                }`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-1 text-xs text-gray-500">
              <span>0%</span>
              <span className="text-gray-600">Your Performance</span>
              <span>100%</span>
            </div>
          </div>

          {/* Qualification Status */}
          <div
            className={`p-4 rounded-lg ${
              isRejected
                ? "bg-red-50 border-2 border-red-500"
                : isQualified
                ? "bg-green-50 border-2 border-green-500"
                : "bg-blue-50 border-2 border-blue-500"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="text-4xl">
                {isRejected ? "❌" : isQualified ? "✅" : "📋"}
              </div>
              <div>
                <h3
                  className={`text-xl font-bold ${
                    isRejected
                      ? "text-red-700"
                      : isQualified
                      ? "text-green-700"
                      : "text-blue-700"
                  }`}
                >
                  {isRejected
                    ? "Rejected by Admin"
                    : isQualified
                    ? "Approved for Next Round!"
                    : "Pending Admin Review"}
                </h3>
                <p
                  className={`text-sm ${
                    isRejected
                      ? "text-red-600"
                      : isQualified
                      ? "text-green-600"
                      : "text-blue-600"
                  }`}
                >
                  {isRejected
                    ? `Unfortunately, the admin has not approved your team to proceed to Round ${
                        roundNumber + 1
                      }. Your score: ${percentage.toFixed(2)}%.`
                    : isQualified
                    ? `Congratulations! Admin has approved you for Round ${
                        roundNumber + 1
                      }!`
                    : `Your score: ${percentage.toFixed(
                        2
                      )}%. Admin will review your results and approve qualified teams.`}
                </p>
              </div>
            </div>
          </div>

          {/* Rank */}
          {result.rank && (
            <div className="text-center">
              <p className="text-gray-600 mb-2">Your Rank</p>
              <div className="inline-flex items-center gap-2 bg-yellow-50 border-2 border-yellow-400 rounded-full px-6 py-3">
                <span className="text-3xl">
                  {result.rank === 1
                    ? "🥇"
                    : result.rank === 2
                    ? "🥈"
                    : result.rank === 3
                    ? "🥉"
                    : "🏅"}
                </span>
                <span className="text-2xl font-bold text-yellow-700">
                  Rank #{result.rank}
                </span>
              </div>
            </div>
          )}

          {/* Certificate Info */}
          {isQualified && (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🎓</div>
                <div>
                  <h4 className="font-bold text-blue-900">
                    Certificate Generated!
                  </h4>
                  <p className="text-sm text-blue-700">
                    Your certificate has been generated upon admin approval and is
                    available in your dashboard.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Admin Review Info for Pending Approval */}
          {!isQualified && !isRejected && (
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">⏳</div>
                <div>
                  <h4 className="font-bold text-yellow-900">Awaiting Admin Approval</h4>
                  <p className="text-sm text-yellow-700">
                    Your results have been submitted. The admin will review all teams
                    and approve qualified participants. You'll be notified once a decision is made.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Rejection Info */}
          {isRejected && (
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">ℹ️</div>
                <div>
                  <h4 className="font-bold text-red-900">Not Approved</h4>
                  <p className="text-sm text-red-700">
                    The admin has reviewed your submission and decided not to approve your
                    team for the next round. Thank you for participating in Round {roundNumber}.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="bg-gray-50 px-6 py-4 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold"
          >
            Close
          </button>
          {isQualified && roundNumber < 3 && (
            <button
              onClick={onNextRound}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 font-semibold"
            >
              Proceed to Round {roundNumber + 1} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoundResultModal;
