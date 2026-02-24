import React from 'react';
import { Modal, Form, Button, notification } from 'antd';
import { useCreateUser } from '@/entities/user/model/useCreateUser';
import { CreateUserDto } from '@/shared/types/user';
import { UserForm } from '@/shared/ui/UserForm';

interface CreateUserModalProps {
  open: boolean;
  onCancel: () => void;
}

export const CreateUserModal: React.FC<CreateUserModalProps> = ({
  open,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const createUserMutation = useCreateUser();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await createUserMutation.mutateAsync(values as CreateUserDto);
      form.resetFields();
      notification.success({
        message: 'Пользователь создан',
        description: 'Пользователь успешно добавлен в систему',
      });
      onCancel();
    } catch (error: any) {
      if (error?.errorFields) {
        return;
      }
    }
  };

  const handleCancel = () => {
    if (!createUserMutation.isPending) {
      form.resetFields();
      onCancel();
    }
  };

  return (
    <Modal
      title="Создание пользователя"
      open={open}
      onCancel={handleCancel}
      maskClosable={!createUserMutation.isPending}
      footer={[
        <Button
          key="create"
          type="primary"
          onClick={handleSubmit}
          loading={createUserMutation.isPending}
        >
          Создать
        </Button>,
        <Button
          key="cancel"
          type="primary"
          onClick={handleCancel}
          disabled={createUserMutation.isPending}
        >
          Отмена
        </Button>,
      ]}
    >
      <UserForm form={form} />
    </Modal>
  );
};
