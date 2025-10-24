import { View, Text } from "@tarojs/components";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { useState } from "react";

interface ModalShowcaseProps {
  onBack: () => void;
}

export function ModalShowcase({ onBack }: ModalShowcaseProps) {
  const [showBasicModal, setShowBasicModal] = useState(false);
  const [showGlassModal, setShowGlassModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showSmModal, setShowSmModal] = useState(false);
  const [showLgModal, setShowLgModal] = useState(false);
  const [showNoCloseModal, setShowNoCloseModal] = useState(false);
  const [showContentModal, setShowContentModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  return (
    <View className="min-h-screen bg-gray-50">
      {/* 返回按钮 */}
      <View className="px-6 pt-4 pb-2 bg-white">
        <View 
          className="inline-flex flex-row items-center gap-2 px-3 py-2 rounded-full bg-gray-50 active:bg-gray-100 transition-all"
          onClick={onBack}
        >
          <Text className="text-lg text-gray-700">‹</Text>
          <Text className="text-sm text-gray-700 font-medium">返回</Text>
        </View>
      </View>

      <View className="px-6 py-6 space-y-6">
        {/* 不同样式 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📦 不同样式</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button onClick={() => setShowBasicModal(true)}>Default Modal</Button>
            <Button variant="outline" onClick={() => setShowGlassModal(true)}>Glass Modal</Button>
            <Button variant="premium" onClick={() => setShowPremiumModal(true)}>Premium Modal</Button>
          </View>
        </View>

        {/* 不同尺寸 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📏 不同尺寸</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button size="sm" onClick={() => setShowSmModal(true)}>Small Modal</Button>
            <Button size="md" onClick={() => setShowLgModal(true)}>Large Modal</Button>
          </View>
        </View>

        {/* 特殊配置 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">⚙️ 特殊配置</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button variant="outline" onClick={() => setShowNoCloseModal(true)}>
              无关闭按钮
            </Button>
            <Button variant="outline" onClick={() => setShowContentModal(true)}>
              自定义内容
            </Button>
          </View>
        </View>

        {/* 实际应用示例 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎯 实际应用示例</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button variant="success" fullWidth onClick={() => setShowConfirmModal(true)}>
              确认对话框
            </Button>
          </View>
        </View>

        <View className="h-20" />
      </View>

      {/* Modal 实例 */}
      <Modal
        visible={showBasicModal}
        title="默认模态框"
        onClose={() => setShowBasicModal(false)}
        variant="default"
      >
        <Text className="text-sm text-gray-600 block">这是一个默认样式的模态框</Text>
      </Modal>

      <Modal
        visible={showGlassModal}
        title="毛玻璃模态框"
        onClose={() => setShowGlassModal(false)}
        variant="glass"
      >
        <Text className="text-sm text-gray-600 block">这是一个毛玻璃效果的模态框</Text>
      </Modal>

      <Modal
        visible={showPremiumModal}
        title="高级模态框"
        onClose={() => setShowPremiumModal(false)}
        variant="premium"
      >
        <Text className="text-sm text-white/90 block">这是一个高级样式的模态框</Text>
      </Modal>

      <Modal
        visible={showSmModal}
        title="小尺寸"
        onClose={() => setShowSmModal(false)}
        size="sm"
      >
        <Text className="text-sm text-gray-600 block">小尺寸模态框</Text>
      </Modal>

      <Modal
        visible={showLgModal}
        title="大尺寸"
        onClose={() => setShowLgModal(false)}
        size="lg"
      >
        <Text className="text-sm text-gray-600 block">大尺寸模态框，适合展示更多内容</Text>
      </Modal>

      <Modal
        visible={showNoCloseModal}
        title="无关闭按钮"
        onClose={() => setShowNoCloseModal(false)}
        showCloseButton={false}
        maskClosable={false}
        onConfirm={() => setShowNoCloseModal(false)}
        confirmText="知道了"
      >
        <Text className="text-sm text-gray-600 block">这个模态框没有关闭按钮，必须点击按钮才能关闭</Text>
      </Modal>

      <Modal
        visible={showContentModal}
        title="自定义内容"
        onClose={() => setShowContentModal(false)}
      >
        <View className="space-y-4">
          <Input label="用户名" placeholder="请输入用户名" size="sm" />
          <Input label="邮箱" placeholder="请输入邮箱" size="sm" />
          <Text className="text-xs text-gray-500 block">可以在模态框中放置任意内容</Text>
        </View>
      </Modal>

      <Modal
        visible={showConfirmModal}
        title="确认操作"
        onClose={() => setShowConfirmModal(false)}
        onConfirm={() => {
          console.log('确认操作');
        }}
        onCancel={() => {
          console.log('取消操作');
        }}
        confirmText="确认"
        cancelText="取消"
      >
        <Text className="text-sm text-gray-600 block">您确定要执行此操作吗？此操作不可撤销。</Text>
      </Modal>
    </View>
  );
}

