import { useState } from "react";
import { toast } from "react-toastify";
import {
  Trash2,
  RotateCcw,
  Info,
  ExternalLink,
  AlertTriangle,
  Bell,
  CheckCircle2,
  BellOff,
  Volume2,
  VolumeX,
} from "lucide-react";
import Button from "../components/ui/Button";
import { loadSoundEnabled, saveSoundEnabled } from "../utils/soundStorage";
import { testSound } from "../utils/notificationSound";

const Settings = ({ onClear, onReset, taskCount }) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [notifPermission, setNotifPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "unsupported"
  );

  const [soundEnabled, setSoundEnabled] = useState(loadSoundEnabled);

  const requestNotifPermission = async () => {
    if (typeof Notification === "undefined") return;
    const result = await Notification.requestPermission();
    setNotifPermission(result);
    if (result === "granted") {
      toast.success("Browser notifications enabled!");
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    saveSoundEnabled(next);
  };

  const handleClearAll = () => {
    onClear();
    toast.success("All tasks cleared.");
    setConfirmClear(false);
  };

  const handleReset = () => {
    onReset();
    toast.success("Demo tasks restored!");
    setConfirmReset(false);
  };

  return (
    <div className="max-w-2xl space-y-5">
      {/* Task data section */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-zinc-800">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">Task Data</h2>
          <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
            Manage your stored tasks. You currently have{" "}
            <strong className="text-gray-600 dark:text-zinc-300">{taskCount}</strong>{" "}
            task{taskCount !== 1 ? "s" : ""}.
          </p>
        </div>

        <div className="p-6 space-y-4">
          {/* Clear all tasks */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">Clear All Tasks</p>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
                Permanently delete all tasks from localStorage. This cannot be undone.
              </p>
            </div>
            <div className="shrink-0">
              {confirmClear ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-red-600 dark:text-red-400 font-medium">Sure?</span>
                  <Button size="sm" variant="danger" onClick={handleClearAll}>
                    Yes, clear all
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setConfirmClear(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => setConfirmClear(true)}
                >
                  <Trash2 size={14} />
                  Clear All
                </Button>
              )}
            </div>
          </div>

          {/* Reset demo tasks */}
          <div className="flex items-start justify-between gap-4 pt-4 border-t border-gray-200 dark:border-zinc-800">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">Load Demo Tasks</p>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
                Replace all current tasks with a fresh set of demo tasks.
              </p>
            </div>
            <div className="shrink-0">
              {confirmReset ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">Replace all?</span>
                  <Button size="sm" onClick={handleReset}>
                    Yes, reset
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={14} />
                  Reset Demo
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Browser Notifications */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-zinc-800 flex items-center gap-2">
          <Bell size={16} className="text-gray-400 dark:text-zinc-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">Browser Notifications</h2>
        </div>
        <div className="p-6">
          {notifPermission === "unsupported" ? (
            <p className="text-sm text-gray-400 dark:text-zinc-500">
              Your browser does not support the Notification API.
            </p>
          ) : (
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">Permission Status</p>
                <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5 max-w-xs">
                  {notifPermission === "granted" &&
                    "Notifications are enabled. TaskFlow will alert you even when you are in another tab."}
                  {notifPermission === "denied" &&
                    "Notifications are blocked. To enable them, click the lock icon in your browser's address bar and allow notifications for this site."}
                  {notifPermission === "default" &&
                    "Click 'Enable' to allow TaskFlow to show reminder notifications in your browser."}
                </p>
              </div>
              <div className="shrink-0">
                {notifPermission === "granted" && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 dark:bg-green-500/15 text-green-700 dark:text-green-400 rounded-lg text-xs font-medium">
                    <CheckCircle2 size={13} />
                    Enabled
                  </span>
                )}
                {notifPermission === "denied" && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-100 dark:bg-red-500/15 text-red-700 dark:text-red-400 rounded-lg text-xs font-medium">
                    <BellOff size={13} />
                    Blocked
                  </span>
                )}
                {notifPermission === "default" && (
                  <Button size="sm" onClick={requestNotifPermission}>
                    <Bell size={14} />
                    Enable
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Notification Sound */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-zinc-800 flex items-center gap-2">
          <Volume2 size={16} className="text-gray-400 dark:text-zinc-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">Notification Sound</h2>
        </div>
        <div className="p-6 space-y-4">
          {/* Enable / disable toggle */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">Enable Notification Sound</p>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
                Play a short chime when a reminder time is reached.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              onClick={toggleSound}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full
                transition-colors duration-200 cursor-pointer focus:outline-none
                focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                focus:ring-offset-white dark:focus:ring-offset-zinc-900
                ${soundEnabled ? "bg-blue-600" : "bg-gray-200 dark:bg-zinc-700"}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white
                  transition-transform duration-200
                  ${soundEnabled ? "translate-x-6" : "translate-x-1"}`}
              />
            </button>
          </div>

          {/* Test Sound button */}
          <div className="flex items-start justify-between gap-4 pt-4 border-t border-gray-200 dark:border-zinc-800">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">Test Sound</p>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
                Click to preview the notification chime. Make sure your volume is on.
              </p>
            </div>
            <div className="shrink-0">
              <Button size="sm" variant="secondary" onClick={testSound}>
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                Play
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Warning notice */}
      <div className="flex gap-3 p-4 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 rounded-xl">
        <AlertTriangle size={18} className="text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800 dark:text-amber-300/80">
          All tasks are stored in your browser&apos;s{" "}
          <strong className="text-amber-900 dark:text-amber-300">localStorage</strong>.
          Clearing browser data or using a different browser will remove your tasks.
        </p>
      </div>

      {/* About the project */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-zinc-800 flex items-center gap-2">
          <Info size={16} className="text-gray-400 dark:text-zinc-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">About TaskFlow</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {[
              ["Project", "TaskFlow"],
              ["Version", "1.0.0"],
              ["Built with", "React + Vite"],
              ["Styling", "Tailwind CSS v4"],
              ["Routing", "React Router DOM"],
              ["Storage", "localStorage"],
            ].map(([label, val]) => (
              <div key={label}>
                <p className="text-xs text-gray-400 dark:text-zinc-600 mb-0.5">{label}</p>
                <p className="font-medium text-gray-600 dark:text-zinc-300">{val}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-200 dark:border-zinc-800">
            <p className="text-xs text-gray-400 dark:text-zinc-500 leading-relaxed">
              TaskFlow is a beginner-friendly React project built for learning
              purposes. It demonstrates useState, useEffect, React Router, props,
              event handlers, and localStorage in a real-world context.
            </p>
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-400 dark:text-zinc-500
              hover:text-gray-700 dark:hover:text-zinc-200 transition-colors duration-200"
          >
            <ExternalLink size={15} />
            View on GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Settings;
